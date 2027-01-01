"""Private event contract candidate. No connector, secrets or live trace installed."""
from __future__ import annotations
from datetime import datetime, timezone, timedelta
from enum import Enum
from typing import Annotated, Literal
from uuid import UUID
from threading import RLock
from pathlib import Path
import json
import hmac
from fastapi import FastAPI, Header, HTTPException, Response, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, AwareDatetime

class Dept(str, Enum):
    engineering="engineering"
    vision="vision"
    speech="speech"
    research="research"
    learning="learning"
    quality="quality"
    infra="infra"
    content="content"
    seo="seo"
    agents="agents"
    design="design"
    models="models"
    frontend="frontend"
    backend="backend"
    marketing="marketing"

class Status(str, Enum):
    queued="queued"
    running="running"
    review="review"
    blocked="blocked"
    completed="completed"
    idle="idle"

# Only these deliberately public project labels can leave the private collector.
class Project(str, Enum):
    ai_academy="ai-academy"
    trade_academy="trade-academy"
    atlas="atlas"
    model_bench="model-bench"
    ocr="ocr"
    speech="speech"
    portfolio="portfolio"
    agent_lab="agent-lab"
    erp_learning="erp-learning"
    content_channel="content-channel"

class AgentEvent(BaseModel):
    model_config=ConfigDict(extra="forbid")
    event_id: UUID
    department: Dept
    status: Status
    observed_at: AwareDatetime
    ttl_seconds: Annotated[int, Field(ge=5, le=300)]
    project: Project|None=None
    sequence: Annotated[int, Field(ge=1, le=2**31-1)]
    source_kind: Literal["authenticated_adapter"]

# Exact public-safe role design allowlist mirrored from the portfolio role registry.
ROLE_ALLOWLIST = json.loads(Path(__file__).with_name("role-allowlist.json").read_text())
assert set(ROLE_ALLOWLIST)=={d.value for d in Dept}
assert all(len(roles)==3 and len(set(roles))==3 for roles in ROLE_ALLOWLIST.values())

class RoleEvent(AgentEvent):
    role: Annotated[str, Field(min_length=1,max_length=64,pattern=r"^[a-z0-9-]+$")]

# Historical evidence only. These events do not describe agent presence.
PUBLIC_RELEASES = (
    {"department":"learning","project":"ai-academy","kind":"release_verified","date":"2027-01-01","revision":"72572fe0","url":"https://github.com/MohammadRezaHalakoo/trust-intelligence-academy-pages/commit/72572fe0021908058720e3c314c26ce2bb781bf6"},
    {"department":"quality","project":"ai-academy","kind":"workflow_passed","date":"2027-01-01","revision":"72572fe0","url":"https://github.com/MohammadRezaHalakoo/trust-intelligence-academy-pages/actions/runs/53165535865"},
    {"department":"models","project":"model-bench","kind":"release_verified","date":"2027-01-01","revision":"bac528a","url":"https://huggingface.co/spaces/MohammadReza-Halakoo/halakoo-model-bench/commit/bac528af87c0edb5e71bb534c832595853c3852d"},
    {"department":"infra","project":"atlas","kind":"release_verified","date":"2027-01-01","revision":"b0c84eee","url":"https://mohammadrezahalakoo.github.io/ashegh-ai-tool-atlas-/?release=b0c84eee"},
    {"department":"research","project":"trade-academy","kind":"release_verified","date":"2027-01-01","revision":"2191de9f","url":"https://mohammadrezahalakoo.github.io/ashegh-flow-academy/?v=2191de9f"},
    {"department":"vision","project":"ocr","kind":"release_verified","date":"2027-01-01","revision":"3b1658c","url":"https://huggingface.co/spaces/MohammadReza-Halakoo/halakoo-vision-ocr/commit/3b1658c9807bc43678d3000193594f9bde56918d"},
    {"department":"speech","project":"speech","kind":"release_verified","date":"2027-01-01","revision":"5647a35","url":"https://huggingface.co/spaces/MohammadReza-Halakoo/halakoo-speech-lab/commit/5647a35aa29c18cc8eba7e7033cb9e533653f306"},
)

def create_app(*, read_key: str|None=None, writer_keys: dict[Dept,str]|None=None, role_writer_keys: dict[tuple[Dept,str],str]|None=None, now=lambda:datetime.now(timezone.utc)):
    app=FastAPI(title="Office event contract", docs_url=None, redoc_url=None, openapi_url=None)
    @app.exception_handler(RequestValidationError)
    async def validation_error(_request:Request, _exc:RequestValidationError):
        return JSONResponse(status_code=422,content={"detail":"Invalid event contract"},headers={"Cache-Control":"no-store"})
    keys = writer_keys or {}
    events:dict[Dept,AgentEvent]={}
    role_keys=role_writer_keys or {}
    role_events:dict[tuple[Dept,str],RoleEvent]={}
    lock=RLock()
    def auth(value:str|None, expected:str|None):
        if not expected or not value or not hmac.compare_digest(value.encode("utf-8"),("Bearer "+expected).encode("utf-8")):
            raise HTTPException(401,"Not authorized")
    def stamp():return now().astimezone(timezone.utc)
    @app.get("/v1/public/snapshot")
    def public(response:Response):
        response.headers["Cache-Control"]="public, max-age=60"
        return {"schema_version":1,"mode":"historical_public_releases","as_of":"2027-01-01","agent_presence":"unknown","releases":list(PUBLIC_RELEASES)}
    @app.post("/v1/private/events",status_code=202)
    def accept(event:AgentEvent, authorization:str|None=Header(default=None)):
        auth(authorization,keys.get(event.department))
        current=stamp()
        if event.observed_at > current+timedelta(seconds=5) or event.observed_at+timedelta(seconds=event.ttl_seconds)<=current:
            raise HTTPException(422,"Event outside freshness window")
        with lock:
            previous=events.get(event.department)
            if previous and (event.sequence<=previous.sequence or event.observed_at<previous.observed_at or event.event_id==previous.event_id):
                raise HTTPException(409,"Out-of-order or duplicate event")
            events[event.department]=event
        return {"accepted":True,"department":event.department}
    @app.get("/v1/private/snapshot")
    def private(response:Response, authorization:str|None=Header(default=None)):
        auth(authorization,read_key)
        response.headers["Cache-Control"]="no-store"
        current=stamp()
        statuses=[]
        with lock:
            for d in Dept:
                e=events.get(d)
                if e is None or e.observed_at+timedelta(seconds=e.ttl_seconds)<=current:
                    statuses.append({"department":d,"status":"unknown","source_kind":"none"})
                else:
                    statuses.append({"department":d,"status":e.status,"source_kind":e.source_kind,"observed_at":e.observed_at,"expires_at":e.observed_at+timedelta(seconds=e.ttl_seconds),"project":e.project})
        return {"schema_version":1,"mode":"private_authenticated_adapter","observed_at":current,"departments":statuses}
    @app.post("/v2/private/events",status_code=202)
    def accept_role(event:RoleEvent, authorization:str|None=Header(default=None)):
        role_id=(event.department,event.role)
        if event.role not in ROLE_ALLOWLIST[event.department.value]:
            raise HTTPException(422,"Unknown role")
        auth(authorization,role_keys.get(role_id))
        current=stamp()
        if event.observed_at > current+timedelta(seconds=5) or event.observed_at+timedelta(seconds=event.ttl_seconds)<=current:
            raise HTTPException(422,"Event outside freshness window")
        with lock:
            previous=role_events.get(role_id)
            if previous and (event.sequence<=previous.sequence or event.observed_at<previous.observed_at):
                raise HTTPException(409,"Out-of-order role event")
            if any(e.event_id==event.event_id for e in role_events.values()):
                raise HTTPException(409,"Duplicate event identifier")
            role_events[role_id]=event
        return {"accepted":True,"department":event.department,"role":event.role}
    @app.get("/v2/private/snapshot")
    def private_roles(response:Response, authorization:str|None=Header(default=None)):
        auth(authorization,read_key)
        response.headers["Cache-Control"]="no-store"
        current=stamp()
        statuses=[]
        with lock:
            for d in Dept:
                for role in ROLE_ALLOWLIST[d.value]:
                    e=role_events.get((d,role))
                    if e is None or e.observed_at+timedelta(seconds=e.ttl_seconds)<=current:
                        statuses.append({"department":d,"role":role,"status":"unknown","source_kind":"none"})
                    else:
                        statuses.append({"department":d,"role":role,"status":e.status,"source_kind":e.source_kind,"observed_at":e.observed_at,"expires_at":e.observed_at+timedelta(seconds=e.ttl_seconds),"project":e.project})
        return {"schema_version":2,"mode":"private_authenticated_role_adapter","observed_at":current,"roles":statuses}
    return app

# No runtime writer is preconfigured. Hosting without keys cannot show private state.
app=create_app()
