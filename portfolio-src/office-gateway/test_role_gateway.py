import unittest
from datetime import datetime,timezone,timedelta
from uuid import uuid4
from fastapi.testclient import TestClient
from gateway import create_app,Dept,ROLE_ALLOWLIST
class RoleTests(unittest.TestCase):
    def setUp(self):
        self.now=datetime(2027,1,1,17,40,tzinfo=timezone.utc)
        self.client=TestClient(create_app(read_key="test.reader",writer_keys={Dept.frontend:"test.legacy"},role_writer_keys={(Dept.frontend,"react"):"test.react",(Dept.frontend,"responsive"):"test.responsive"},now=lambda:self.now))
        self.reader={"Authorization":"Bearer test.reader"}
        self.writer={"Authorization":"Bearer test.react"}
    def event(self,**change):
        return dict(event_id=str(uuid4()),department="frontend",role="react",status="running",observed_at=self.now.isoformat(),ttl_seconds=20,project="portfolio",sequence=1,source_kind="authenticated_adapter")|change
    def push(self,headers=None,**change):
        return self.client.post("/v2/private/events",json=self.event(**change),headers=headers or self.writer)
    def snapshot(self):return self.client.get("/v2/private/snapshot",headers=self.reader).json()
    def role(self,id):return next(x for x in self.snapshot()["roles"] if x["department"]=="frontend" and x["role"]==id)
    def test_exact_45_roles_unknown(self):
        self.assertEqual(len(ROLE_ALLOWLIST),15);self.assertEqual(len(self.snapshot()["roles"]),45);self.assertEqual({x["status"] for x in self.snapshot()["roles"]},{"unknown"})
    def test_authorized_role_only(self):
        self.assertEqual(self.push().status_code,202);self.assertEqual(self.role("react")["status"],"running");self.assertEqual(self.role("responsive")["status"],"unknown")
    def test_same_department_other_role_denied(self):
        self.assertEqual(self.push(role="responsive").status_code,401)
    def test_unknown_role_rejected(self):
        self.assertEqual(self.push(role="invented").status_code,422)
    def test_legacy_department_key_not_role_key(self):
        self.assertEqual(self.push(headers={"Authorization":"Bearer test.legacy"}).status_code,401)
    def test_private_reader_required(self):
        self.assertEqual(self.client.get("/v2/private/snapshot").status_code,401)
    def test_ttl_role_unknown(self):
        self.push();self.now+=timedelta(seconds=20);self.assertEqual(self.role("react")["status"],"unknown")
    def test_sequence_replay_denied(self):
        self.push();self.assertEqual(self.push(sequence=1).status_code,409)
    def test_event_id_reused_between_roles_denied(self):
        event_id=str(uuid4());self.assertEqual(self.push(event_id=event_id).status_code,202);self.assertEqual(self.push(headers={"Authorization":"Bearer test.responsive"},role="responsive",event_id=event_id).status_code,409)
    def test_raw_info_redacted(self):
        r=self.push(raw_transcript="SECRET_CANARY");self.assertEqual(r.status_code,422);self.assertNotIn("SECRET_CANARY",r.text)
    def test_public_snapshot_unchanged(self):
        old=self.client.get("/v1/public/snapshot").json();self.push();self.assertEqual(old,self.client.get("/v1/public/snapshot").json())
    def test_v1_unchanged_by_v2(self):
        self.push();r=self.client.get("/v1/private/snapshot",headers=self.reader).json();self.assertEqual({e["status"] for e in r["departments"]},{"unknown"})
    def test_no_config_fail_closed(self):
        self.assertEqual(TestClient(create_app()).get("/v2/private/snapshot",headers=self.reader).status_code,401)
    def test_no_store(self):
        self.assertEqual(self.client.get("/v2/private/snapshot",headers=self.reader).headers["cache-control"],"no-store")
if __name__=="__main__":unittest.main(verbosity=2)
