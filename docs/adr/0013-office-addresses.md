# ADR-0013: Office addresses (Ceará and Brasília)

## Context

The briefing left "Endereço Físico" blank, so the site said only "Atendimento em todo o Brasil" and the
structured data had no address. The client then sent two Google Maps links, one per region.

- Brasília: the link opens the firm's own Google listing ("Juliana Rangel - Advocacia", SHIS QL 6, Casa 16,
  Lago Sul, 71620-115).
- Ceará: the link opens another business's listing ("Antonio Motopeças e Acessórios", R. São Francisco, 308,
  Padre Vieira, Viçosa do Ceará, 62300-000). The street address is used. Whether the office is at that address
  (same building, or a nearby pin) is **unconfirmed with the client**.

## Decision

- `site.json` gets an `offices` array keyed by `region`, matching `whatsapp.numbers[].region`.
- `Contact` shows each office's address under its region card with a "Ver no mapa" link. `Footer` lists both.
- The Ceará map link is a Maps search for the address, not the shared link, so visitors are not sent to
  another company's listing. Swap in the firm's own listing once it has one.
- JSON-LD becomes an `@graph` with one `LegalService` per office, each with its own address, regional phone
  and `hasMap`. Ceará carries the pin's coordinates; Brasília has none (not in the shared URL).

## Open

- Confirm the Ceará address with the client, and whether a Google Business Profile exists for it.
