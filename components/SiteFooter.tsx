/**
 * Section 8 of the spec. The disclaimer answers a 2nd Infantry Division
 * SJA requirement about private organisations advertising on post.
 * It may not be deleted or shortened.
 *
 * The contact line (Dr. Maza, KDVA Casey Chapter) was dropped for the
 * 23 December concert at the user's request: that event is hosted by KDVA
 * Korea Region, and no contact was named for it. The disclaimer is unchanged.
 *
 * There is deliberately no link to /staff here. One used to sit after his
 * name and read as though "Staff" were his title. Staff reach the roster
 * by typing /staff, or from a bookmark made before the night.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="rule-thin mb-4" />
      Hosted by KDVA, a private veterans association — not an official U.S. Army function or
      endorsement. Attendance is voluntary and off duty. RSVP is not required to attend.
    </footer>
  );
}
