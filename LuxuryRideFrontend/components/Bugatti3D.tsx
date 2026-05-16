export default function Bugatti3D() {
    return (
      <div className="w-full h-[650px] rounded-3xl overflow-hidden">
        <iframe
          title="Bugatti 3D Model"
          className="w-full h-full"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/5ae6352593094f02b25c941cbbc88bbd/embed?autostart=1&ui_infos=0&ui_controls=1"
        />
      </div>
    )
  }