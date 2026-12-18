/**
 * The poster's header block. It sits above every screen. The wording
 * follows the Christmas ROK-U.S. Friendship Concert poster (WED 23 DEC),
 * so it is not adjustable here without the poster changing first.
 *
 * The poster has no RSVP deadline (confirmed by the user), so nothing here
 * changes with the date. The poster prints "Mezzaning Bridge Hall"; the
 * hall at Dragon Hill Lodge is the Mezzanine, so that is what we show.
 */
export function PosterHeader() {
  return (
    <header className="pt-[26px]">
      <div className="rule" />

      <div className="eyebrow">
        <span>KOREA DEFENSE VETERANS ASSOCIATION</span>
        <span>YONGSAN / ROK</span>
      </div>

      <h1 className="headline">
        <span className="text-paper">CHRISTMAS</span>
        <span className="text-red">ROK-U.S.</span>
      </h1>

      <div className="venue">FRIENDSHIP CONCERT</div>

      <div className="bar">WED 23 DEC &nbsp;·&nbsp; 1700–2000</div>

      <div className="meta">
        SPECIAL GUEST LEE JEONG-BONG
        <br />
        JULIA &amp; ROMIET · BLUEBEATZ · PETE JUNG BAND
        <br />
        MC KIM BO-KYUNG · PARK HA-YOOL
        <br />
        MEZZANINE BRIDGE HALL · DRAGON HILL LODGE
        <br />
        1600 DRONE &amp; DEFENSE EXPO · 1730 VIP TOUR
        <br />
        1800 DINNER &amp; CAROLS · ADMISSION IS FREE
        <br />
        HOSTED BY KDVA KOREA REGION · TED MEDIA
        <br />
        VOICE ON THE STREET
      </div>
    </header>
  );
}
