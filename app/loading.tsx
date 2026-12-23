import Image from "next/image";

export default function Loading() {
  return (
    <div className="site-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="site-loader-inner">
        <div className="site-loader-ring" aria-hidden="true" />
        <Image
          src="/logo/CoEB-logo-white.png"
          alt="CoEB"
          width={110}
          height={80}
          className="site-loader-logo"
          priority
        />
      </div>
      <span className="site-loader-text">Center of Excellence in Biodiversity</span>
    </div>
  );
}
