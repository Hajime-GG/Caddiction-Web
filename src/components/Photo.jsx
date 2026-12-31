import { useState } from "react";

export default function Photo({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`photo-frame ${className} ${failed ? "photo-frame--empty" : ""}`}>
      {!failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
      {failed && (
        <div className="photo-placeholder">
          <span>PHOTO</span>
          <small>Add image</small>
        </div>
      )}
    </div>
  );
}
