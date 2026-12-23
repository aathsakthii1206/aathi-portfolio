import { downloadResumePdf } from "../downloadResume";
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { deleteDoc, doc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  CheckCircle,
  FileText,
  Image as ImageIcon,
  Lock,
  LogOut,
  Trash2,
  Upload,
} from "lucide-react";
import { ADMIN_EMAIL, auth, db } from "../firebase";

// Auto-compress image (keeps PNG transparency via WebP, stays fast & under 1MB)
function compressImage(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("File read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/webp", 0.86);
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function readPdfAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("PDF read failed"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

export default function AdminPanel({ assets, onExit }) {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);
    });
    return () => unsub();
  }, []);

  const showStatus = (type, text) => {
    setStatus({ type, text });
    setTimeout(() => setStatus({ type: "", text: "" }), 4500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setBusy("login");
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (cred.user.email !== ADMIN_EMAIL) {
        await signOut(auth);
        showStatus("error", "Access denied. Admin account only.");
      } else {
        showStatus("ok", "Logged in! Welcome back Aathi.");
      }
    } catch (err) {
      showStatus("error", "Login failed: Email or password check pannu.");
    } finally {
      setBusy("");
    }
  };

  const handlePhotoUpload = async (slot, file) => {
    if (!file) return;
    setBusy(slot);
    try {
      const maxDim = slot === "hero" ? 1000 : 520;
      const dataUrl = await compressImage(file, maxDim);
      if (dataUrl.length > 900000) {
        showStatus("error", "Image romba perusu da, chinna photo try pannu.");
        return;
      }
      await setDoc(doc(db, "portfolio_assets", slot), {
        url: dataUrl,
        updatedAt: new Date().toISOString(),
      });
      showStatus(
        "ok",
        slot === "hero"
          ? "Hero photo live-ah update aayiduchu!"
          : "Contact avatar photo live-ah update aayiduchu!"
      );
    } catch (err) {
      showStatus("error", "Upload error: Firebase rules & config check pannu.");
    } finally {
      setBusy("");
    }
  };

  const handleResumeUpload = async (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      showStatus("error", "PDF file mattum upload pannu da.");
      return;
    }
    if (file.size > 720 * 1024) {
      showStatus(
        "error",
        "PDF 720KB-kulla irukkanum (ilovepdf-la compress pannitu podu)."
      );
      return;
    }
    setBusy("resume");
    try {
      const dataUrl = await readPdfAsDataUrl(file);
      await setDoc(doc(db, "portfolio_assets", "resume"), {
        url: dataUrl,
        fileName: file.name || "Aathisakthi_T_Resume.pdf",
        updatedAt: new Date().toISOString(),
      });
      showStatus("ok", "Resume PDF live-ah update aayiduchu!");
    } catch (err) {
      showStatus("error", "Resume upload error: Firebase rules check pannu.");
    } finally {
      setBusy("");
    }
  };

  const handleReset = async (slot) => {
    setBusy(slot);
    try {
      await deleteDoc(doc(db, "portfolio_assets", slot));
      showStatus("ok", `${slot.toUpperCase()} default-ku reset aayiduchu.`);
    } catch (err) {
      showStatus("error", "Reset failed.");
    } finally {
      setBusy("");
    }
  };

  if (checkingAuth) {
    return (
      <section className="admin-shell">
        <div className="admin-card">Checking admin session...</div>
      </section>
    );
  }

  const isAuthorized = user && user.email === ADMIN_EMAIL;

  return (
    <section className="admin-shell">
      <div className="page-shell">
        <div className="admin-topbar">
          <button type="button" onClick={onExit} className="pill-btn pill-outline">
            <ArrowLeft size={15} style={{ marginRight: "8px" }} />
            Back to Portfolio
          </button>

          {isAuthorized && (
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="pill-btn pill-outline"
            >
              <LogOut size={15} style={{ marginRight: "8px" }} />
              Logout
            </button>
          )}
        </div>

        {status.text && (
          <div className={`admin-toast ${status.type}`}>
            <CheckCircle size={16} />
            <span>{status.text}</span>
          </div>
        )}

        {!isAuthorized ? (
          <form onSubmit={handleLogin} className="admin-login-box">
            <div className="admin-badge">
              <Lock size={14} />
              <span>PRIVATE ADMIN ACCESS</span>
            </div>
            <h1 className="display-title admin-heading">ADMIN LOGIN</h1>
            <p className="admin-sub">
              Sign in with your Firebase admin account to update photos &
              resume live.
            </p>

            <label className="admin-label">
              <span>Admin Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="admin-label">
              <span>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </label>

            <button
              type="submit"
              disabled={busy === "login"}
              className="pill-btn pill-solid admin-submit"
            >
              {busy === "login" ? "Signing in..." : "Unlock Admin Panel"}
            </button>
          </form>
        ) : (
          <div className="admin-dashboard">
            <div className="admin-header">
              <p className="preloader-tag">[ LIVE FIREBASE CMS ]</p>
              <h1 className="display-title admin-heading">
                PORTFOLIO <span className="serif-accent">Manager</span>
              </h1>
              <p className="admin-sub">
                Inga upload pannina udane un live website-la instant-ah update
                aayidum.
              </p>
            </div>

            <div className="admin-grid">
              {/* 1. Hero Photo Card */}
              <div className="admin-card">
                <div className="admin-card-head">
                  <ImageIcon size={18} color="var(--accent)" />
                  <h3>Hero Main Photo</h3>
                </div>

                <div className="admin-preview">
                  <img src={assets.heroPhoto} alt="Hero preview" />
                </div>

                <div className="admin-card-actions">
                  <label className="pill-btn pill-solid admin-file-btn">
                    <Upload size={15} />
                    <span>
                      {busy === "hero" ? "Uploading..." : "Change Hero Photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={busy === "hero"}
                      onChange={(e) =>
                        handlePhotoUpload("hero", e.target.files?.[0])
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-reset-btn"
                    onClick={() => handleReset("hero")}
                  >
                    <Trash2 size={14} /> Reset Default
                  </button>
                </div>
              </div>

              {/* 2. Contact Avatar Card */}
              <div className="admin-card">
                <div className="admin-card-head">
                  <ImageIcon size={18} color="var(--accent)" />
                  <h3>Contact Circle Avatar</h3>
                </div>

                <div className="admin-preview is-circle">
                  <img src={assets.avatarPhoto} alt="Avatar preview" />
                </div>

                <div className="admin-card-actions">
                  <label className="pill-btn pill-solid admin-file-btn">
                    <Upload size={15} />
                    <span>
                      {busy === "avatar" ? "Uploading..." : "Change Avatar"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={busy === "avatar"}
                      onChange={(e) =>
                        handlePhotoUpload("avatar", e.target.files?.[0])
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-reset-btn"
                    onClick={() => handleReset("avatar")}
                  >
                    <Trash2 size={14} /> Reset Default
                  </button>
                </div>
              </div>

              {/* 3. Resume PDF Card */}
              <div className="admin-card">
                <div className="admin-card-head">
                  <FileText size={18} color="var(--accent)" />
                  <h3>Resume PDF</h3>
                </div>

                <div className="admin-resume-box">
                  <FileText size={36} color="var(--accent)" />
                  <strong>{assets.resumeName}</strong>
                  <span>Max size: 720 KB (PDF)</span>
                  <a
                    href={assets.resumeUrl}
                    onClick={(e) =>
                        downloadResumePdf(e, assets.resumeUrl, assets.resumeName)
                    }
                    className="hero-link"
                  >
                    Test Current Download
                  </a>
                </div>

                <div className="admin-card-actions">
                  <label className="pill-btn pill-solid admin-file-btn">
                    <Upload size={15} />
                    <span>
                      {busy === "resume" ? "Uploading..." : "Upload New Resume"}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf"
                      hidden
                      disabled={busy === "resume"}
                      onChange={(e) => handleResumeUpload(e.target.files?.[0])}
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-reset-btn"
                    onClick={() => handleReset("resume")}
                  >
                    <Trash2 size={14} /> Reset Default
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}