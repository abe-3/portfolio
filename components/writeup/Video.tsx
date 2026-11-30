// `portrait` is for vertical phone clips, kept narrow so they don't fill the screen.
export function Video({ id, title, start, portrait }: { id: string; title: string; start?: number; portrait?: boolean }) {
  const query = start ? `?start=${start}` : '';
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}${query}`}
      title={title}
      loading="lazy"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className={portrait ? 'mx-auto aspect-[485/670] w-full max-w-sm rounded-xl' : 'aspect-video w-full rounded-xl'}
    />
  );
}
