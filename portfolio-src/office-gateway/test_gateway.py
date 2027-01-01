import unittest
from datetime import datetime,timezone,timedelta
from uuid import uuid4
from fastapi.testclient import TestClient
from gateway import create_app,Dept

class GatewayTests(unittest.TestCase):
    def setUp(self):
        self.now=datetime(2027,1,1,16,50,tzinfo=timezone.utc)
        self.client=TestClient(create_app(read_key="test-reader",writer_keys={Dept.engineering:"test-frontend",Dept.quality:"test-qc"},now=lambda:self.now))
        self.reader={"Authorization":"Bearer test-reader"}
        self.writer={"Authorization":"Bearer test-frontend"}
    def event(self,**change):
        return dict(event_id=str(uuid4()),department="engineering",status="running",observed_at=self.now.isoformat(),ttl_seconds=60,project="ai-academy",sequence=1,source_kind="authenticated_adapter")|change
    def push(self,**change):return self.client.post("/v1/private/events",json=self.event(**change),headers=self.writer)
    def get(self):
        return self.client.get("/v1/private/snapshot",headers=self.reader).json()
    def test_public_no_private_presence(self):
        r=self.client.get("/v1/public/snapshot"); self.assertEqual(r.status_code,200); self.assertEqual(r.json()["agent_presence"],"unknown")
        self.assertEqual(len(r.json()["releases"]),7)
    def test_private_denied(self):
        self.assertEqual(self.client.get("/v1/private/snapshot").status_code,401)
    def test_writer_denied(self):
        self.assertEqual(self.client.post("/v1/private/events",json=self.event()).status_code,401)
    def test_cross_department_denied(self):
        self.assertEqual(self.push(department="quality").status_code,401)
    def test_private_initial_unknown(self):
        self.assertEqual({d["status"] for d in self.get()["departments"]},{"unknown"})
    def test_fresh_authenticated_event(self):
        self.assertEqual(self.push().status_code,202)
        self.assertEqual(self.get()["departments"][0]["status"],"running")
    def test_expiry_unknown(self):
        self.push();self.now+=timedelta(seconds=60)
        self.assertEqual(self.get()["departments"][0]["status"],"unknown")
    def test_duplicate_sequence(self):
        self.assertEqual(self.push().status_code,202);self.assertEqual(self.push().status_code,409)
    def test_reorder_timestamp(self):
        self.push();self.assertEqual(self.push(sequence=2,observed_at=(self.now-timedelta(seconds=1)).isoformat()).status_code,409)
    def test_future_rejected(self):
        self.assertEqual(self.push(observed_at=(self.now+timedelta(seconds=6)).isoformat()).status_code,422)
    def test_expired_rejected(self):
        self.assertEqual(self.push(observed_at=(self.now-timedelta(seconds=60)).isoformat()).status_code,422)
    def test_no_unknown_raw_field(self):
        r=self.push(raw_prompt="SECRET_CANARY");self.assertEqual(r.status_code,422);self.assertNotIn("SECRET_CANARY",r.text)
        self.assertNotIn("SECRET_CANARY",self.get().__str__())
    def test_public_does_not_change_with_private_event(self):
        old=self.client.get("/v1/public/snapshot").json();self.push()
        self.assertEqual(old,self.client.get("/v1/public/snapshot").json())
    def test_unregistered_writer(self):
        self.assertEqual(self.push(department="research").status_code,401)
    def test_bad_project_denied(self):
        self.assertEqual(self.push(project="SECRET_CANARY").status_code,422)
    def test_no_store(self):
        self.assertEqual(self.client.get("/v1/private/snapshot",headers=self.reader).headers["cache-control"],"no-store")
    def test_no_config_fail_closed(self):
        c=TestClient(create_app());self.assertEqual(c.get("/v1/private/snapshot",headers=self.reader).status_code,401)
    def test_all_statuses(self):
        for i,s in enumerate(("queued","running","review","blocked","completed","idle"),1):
            self.assertEqual(self.push(sequence=i,status=s).status_code,202)
            self.assertEqual(self.get()["departments"][0]["status"],s)
if __name__=="__main__":unittest.main(verbosity=2)
