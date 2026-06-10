from pydantic import BaseModel, model_validator
from typing import Optional, Dict, Any


class AIResult(BaseModel):
    # =========================
    # CORE (Java depends on this)
    # =========================
    is_fake: bool
    confidence: float
    message: str

    # =========================
    # OPTIONAL / FORENSIC
    # =========================
    verdict: Optional[str] = None
    modality: Optional[str] = None
    heatmap: Optional[str] = None
    extra_info: Optional[Dict[str, Any]] = None

    # =========================
    # AUTO-DERIVE VERDICT
    # =========================
    @model_validator(mode="after")
    def set_verdict(self):
        if self.verdict is None:
            self.verdict = "FAKE" if self.is_fake else "REAL"
        return self

    class Config:
        extra = "ignore"   # 🔥 critical for Java compatibility
