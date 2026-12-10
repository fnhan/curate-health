import { MapPinIcon, PhoneIcon } from "lucide-react";

import { addressOneLine } from "@/lib/address";
import { weekRows } from "@/lib/business-hours";
import { HOVER_UNDERLINE } from "@/lib/hover-underline";
import { externalLinkProps } from "@/lib/links";
import { cn } from "@/lib/utils";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";

/**
 * Where the cafe is, when it is open, and how to reach it.
 *
 * WHY THIS EXISTS AT ALL
 *
 * Frank pointed the cafe's Google Business Profile at /cafe on 2026-09-12, so
 * this is the page somebody lands on from Google Maps. It had no hours, no
 * address and no phone anywhere on it. Hours are the first thing that visitor
 * wants and the page could not answer.
 *
 * It also keeps the page honest about its own markup. The CafeOrCoffeeShop
 * entity on this page publishes openingHoursSpecification, and structured data
 * is supposed to describe what the page shows rather than assert things the
 * page keeps to itself.
 *
 * EVERYTHING HERE IS THE CLINIC'S, BY DESIGN
 *
 * The cafe keeps the clinic's hours, address and phone, confirmed by Frank on
 * 2026-09-12, and when the clinic's change the cafe's change with them. So this
 * reads siteSettings rather than holding a copy. A second set of fields would
 * let the two drift the moment somebody edited one, which is the failure CH-025
 * spent a whole ticket undoing for the address.
 */

export function CafeHours({
  siteSettings,
  catchment = true,
  className,
}: {
  siteSettings: SITE_SETTINGS_QUERY_RESULT;
  /**
   * The neighbourhood sentence. On by default, which is /cafe. /cafe/menu
   * turns it off: the sentence is main content on the page the cafe's Google
   * listing opens, and a third copy of it on the site starts to read as a list
   * of places repeated for search rather than an answer to "where are you".
   */
  catchment?: boolean;
  /** For the section: /cafe/menu sets it on the olive green, with white text. */
  className?: string;
}) {
  const hours = siteSettings?.businessHours;
  const contact = siteSettings?.contactInfo;

  if (!hours) return null;

  // Every day is listed, closed ones included, in week order rather than the
  // order Sanity happens to store them in. A visitor scanning for today should
  // not have to work out whether a missing day means closed or unknown, which
  // is the same reasoning the schema uses. The rule is shared with /contact.
  const rows = weekRows(hours);

  return (
    <section className={cn("bg-white py-14 text-primary md:py-24", className)}>
      <div className="container grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <h2 className="text-2xl font-light md:text-3xl">Visit the cafe</h2>
          {/*
            The second sentence is the catchment line Frank approved for
            /contact on 2026-10-28, word for word, and approved here on
            2026-11-12. This is the page the cafe's Google listing opens, so
            it is the one that has to say where the cafe is for people
            searching by neighbourhood. Main content on one page, never the
            footer, per the note in CLAUDE.md.
          */}
          <p className="max-w-prose font-light leading-7">
            The cafe is inside Curate Health and keeps the same hours as the
            clinic.
            {catchment
              ? " We are in Midtown Toronto on Eglinton West, close to Forest Hill, Cedarvale, Humewood and Oakwood Village, in the former City of York."
              : null}
          </p>
          <address className="space-y-3 text-sm not-italic md:text-base">
            <a
              className={cn("flex w-fit items-start gap-2", HOVER_UNDERLINE)}
              href={contact?.mapLink ?? ""}
              {...externalLinkProps(contact?.mapLink ?? "")}
            >
              <MapPinIcon size={18} className="mt-1 shrink-0" />
              <span>{addressOneLine(contact?.address)}</span>
            </a>
            {contact?.phone ? (
              <a
                className={cn("flex w-fit items-center gap-2", HOVER_UNDERLINE)}
                href={`tel:${contact.phone}`}
              >
                <PhoneIcon size={18} className="shrink-0" />
                <span>{contact.phone}</span>
              </a>
            ) : null}
          </address>
        </div>

        <div>
          {/*
            The same size and weight as "Visit the cafe" beside it, at Frank's
            request on 2026-10-18, so the two read as a pair of headings
            rather than a heading and a label. mb-4 becomes the same 1rem
            rhythm the other column gets from space-y-4.
          */}
          <h3 className="mb-4 text-2xl font-light md:text-3xl">Hours</h3>
          <dl className="space-y-2 text-sm md:text-base">
            {rows.map((row) => (
              <div key={row.day} className="grid grid-cols-2 gap-4">
                {/* Not bold: the day and its hours carry equal weight. */}
                <dt>{row.day}</dt>
                <dd className="text-right tabular-nums">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
