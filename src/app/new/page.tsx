import { V7_MARKUP } from "./markup";
import { V7Runner } from "./V7Runner";

// Section 2 ("Built for the stuff you're too busy to do.", the video card) is hidden until the real video is ready.
// Flip to true to show it again: the markup and styles are all still on the page.
const SHOW_VIDEO = false;

export default function NewHomeV7Page() {
  return (
    <>
      {!SHOW_VIDEO && <style dangerouslySetInnerHTML={{ __html: "#sec-video{display:none!important}" }} />}
      <div id="v7" dangerouslySetInnerHTML={{ __html: V7_MARKUP }} />
      <V7Runner />
    </>
  );
}
