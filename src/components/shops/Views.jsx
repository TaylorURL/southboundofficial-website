// Small pictures under a listing's photo, one for each view of it.
export default function Views({ name, photos, shown, onPick }) {
  return (
    <ul className="mt-3 flex gap-3">
      {photos.map((photo, index) => (
        <li key={photo.src}>
          <button
            type="button"
            aria-label={`${name}: ${photo.label}`}
            aria-pressed={index === shown}
            onClick={() => onPick(index)}
            className={`tap block h-16 w-16 overflow-hidden rounded-lg border-2 border-transparent hover:border-bone-500 aria-pressed:border-signal-500 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 ${photo.ground === 'white' ? 'bg-white' : 'bg-ink-800'}`}
          >
            <img
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className={`h-full w-full ${photo.ground === 'photo' ? 'object-cover' : 'object-contain p-1'}`}
            />
          </button>
        </li>
      ))}
    </ul>
  );
}
