# Technical facets and merchant setup

This update applies to Main Collection on `/collections/[handle]`. The read-only snapshot covers 14 collections and 32 distinct SOUNDX products. The four standard facets were already enabled. The GraphiQL app had `read_products` but no `write_products`, so the technical sample data was written through the first-party Shopify Admin UI after confirming the `weaverse-sonic.myshopify.com` store and the signed-in Dev role's access. No production data was changed.

## Definitions

Create a **Collection** metafield `soundx.filter_keys` of type `list.single_line_text_field` with Storefront access set to `PUBLIC_READ`. Enter the bare keys listed for each collection below. Create the following **Product** metafields in the `soundx_filter` namespace with Storefront access set to `PUBLIC_READ`. Add each product definition as a custom filter in Shopify Search & Discovery using the exact source label in the table. Shopify supplies displayed labels and counts in its Storefront response.

| Bare key | Product type | Search & Discovery source label | Stored values and bounds |
| --- | --- | --- | --- |
| `accessory_purpose` | `single_line_text_field` | Accessory purpose | Cushions & protection / Cables, adapters & chargers / Stands & mounts |
| `battery_life` | `single_line_text_field` | Battery life | Under 24 hours (<24 h) / 24 to under 40 hours (≥24 and <40 h) / 40 hours and over (≥40 h) |
| `width` | `single_line_text_field` | Soundbar width | Under 90 cm (<90 cm) / 90 to under 110 cm (≥90 and <110 cm) / 110 cm and over (≥110 cm) |
| `connectivity` | `list.single_line_text_field` | Connectivity | Wi-Fi / HDMI eARC / 3.5 mm. Enter each supported value as a separate list item. |
| `headphone_weight` | `single_line_text_field` | Headphone weight | Under 250 g (<250 g) / 250 g and over (≥250 g) |
| `anc` | `single_line_text_field` | Active noise cancellation | Has ANC. Leave the field empty when ANC is unverified or absent. |
| `weight_class` | `single_line_text_field` | Weight class (display label: Weight) | Under 0.5 kg (<500 g) / 0.5 to under 1 kg (≥500 and <1,000 g) / 1 kg and over (≥1,000 g) |
| `max_spl` | `number_integer` | Maximum SPL (dB at 1 m) | Integer dB SPL measured at 1 m. |
| `driver_size` | `number_integer` | Driver diameter (mm) | Integer headphone driver diameter in mm for a verified single-driver specification. |

Keep the source specifications in their existing fields. Populate facet values only from verified source information. Leave uncertain fields unset. The application does no bucketing, spec parsing, or product-data duplication.

## Collection keys

The fixture uses the approved mapping below. The reviewed catalog confirms all 14 handles. Runtime uses the collection metafield as its source rather than embedding this mapping.

| Handle | Bare keys |
| --- | --- |
| `accessories` | `accessory_purpose` |
| `portable-speakers` | `battery_life` |
| `headphones` | `battery_life` |
| `soundbars` | `width` |
| `wireless-audio-systems` | `connectivity` |
| `spatial-audio-cinema` | `width` |
| `studio-reference-audio` | `headphone_weight` |
| `portable-sound-technology` | `battery_life` |
| `noise-control-focus` | `anc` |
| `compact-audio-engineering` | `weight_class` |
| `high-output-sound` | `max_spl` |
| `connected-home-audio` | `connectivity` |
| `audio-mobility-travel` | `weight_class` |
| `audiophile-essentials` | `driver_size` |

## Source examples and remaining gaps

- **Accessory purpose** — Ear Cushions fit Cushions & protection. Studio Cable and USB-C Adapter fit Cables, adapters & chargers. Wall Mount, Floor Stand and Headphone Stand fit Stands & mounts. Confirm Travel Case and Charge Base with the merchant.
- **Battery life** — Roam Mini at 16 h is Under 24 hours. Pulse Max and Field One are both exactly 24 h and fall into 24 to under 40 hours. Voyage 45 is exactly 40 h and falls into 40 hours and over. Exclude mains-powered and nonnumeric entries.
- **Soundbar width** — Confirm a labeled width or verified W×H×D source before deriving any value from the snapshot's unlabeled triples. The fixture uses explicitly stated example widths of 89, 90 and 110 cm. The headphones in Spatial Audio & Cinema do not qualify for this facet.
- **Connectivity** — Cinema Arc and Cinema 700 have HDMI eARC in TV Connection and belong to Wireless Audio Systems. Voyage 45 lists a 3.5 mm input in Wired Audio. The repeated Wi-Fi text on speakers and soundbars needs merchant verification before using it. Missing wired-audio data leaves support unknown.
- **Headphone weight** — Arc One at 245 g and Focus 40 at 232 g are below 250 g. Studio One at 275 g, Studio One Pro at 318 g and Reference X at 305 g are above it. Exclude non-headphones from this facet.
- **ANC** — Focus 40, Voyage 45 and other headphones list adaptive hybrid active noise cancellation. The same line appears on all eight headphones. Confirm product-specific support before assigning Has ANC.
- **Weight class** — USB-C Adapter at 18 g and Roam Mini at 0.48 kg qualify for Under 0.5 kg. Trail One at 0.96 kg qualifies for 0.5 to under 1 kg. Field One at 1.22 kg qualifies for 1 kg and over. Check the basis for any per-pair weight before comparing it with a single-item measurement.
- **Maximum SPL** — High Output Sound sample specifications give 92 dB SPL at 1 m for speakers and 105 dB SPL at 1 m for soundbars. Confirm these repeated family values with the merchant. Studio One Pro and Reference X have no SPL source value.
- **Driver diameter** — Arc One SE and Focus 40 list 40 mm, Voyage 45 lists 45 mm, and Studio One Pro and Reference X list 50 mm. Exclude multi-driver speaker arrays, soundbars and accessories.

## Runtime and verification handoff

The first combined products and facets request includes the collection setting for unfiltered and ordinary-filter URLs. Incoming SoundX technical filters trigger one lightweight setting read first. The route passes only enabled technical inputs to Shopify. Configuration errors leave ordinary filters usable. A technical group requires a usable Shopify choice with the matching `productMetafield.namespace` and `key`. An enabled selection stays removable if Shopify omits its choice or group. The expired value itself is used as the fallback chip label. Product-level Availability handling still applies, and its Shopify variant-derived counts stay hidden.

Fixture URLs exercise technical groups with price, product-level availability and cursor traversal. Fixture counts are separate from the real Shopify counts.

- `/collections/headphones?filter.p.m.soundx_filter.battery_life=40+hours+and+over&filter.v.availability=0&filter.v.price.lte=100.5`
- `/collections/soundbars?filter.p.m.soundx_filter.width=90+to+under+110+cm&filter.v.availability=0&filter.v.price.lte=100.5`
- `/collections/wireless-audio-systems?filter.p.m.soundx_filter.connectivity=HDMI+eARC&filter.v.availability=0&filter.v.price.lte=100.5`

### Sample store verification

- Shopify Search & Discovery has four original and nine technical sources. Storefront returned the exact allowlist for all 14 collections and matched all 66 technical field values on 30 distinct products. The same raw specifications were used only as source data; `info.specifications` was not modified. The sample reflects explicit Wi-Fi, ANC and SPL rows in the catalog, even when the wording repeats. Reconfirm those values before reusing them in another catalog.
- The authored drawer shows the four standard groups and just the configured technical group on twelve collection routes. Soundbars and Spatial Audio & Cinema expose only the four standard groups. To enable their width choices, populate `soundx_filter.width` after verifying explicitly labeled widths; the definition, Source and allowlists are already set.
- Live checks: Headphones ≥40 hours plus In stock returns Quietform, Focus 40, Arc One SE and Arc One. Wireless Audio Systems with HDMI eARC returns Cinema Arc and Cinema 700. The fixture at 90 to under 110 cm returned Cinema Arc, preserved its selection on reload and returned to the eight-card grid on removal.
- Verified focus and Escape, independent drawer scrolling, Show more preserving a draft, Apply, removal, Clear all, reload and history. The empty state used a real zero-result Shopify query, and the pending and upstream-error states used a local QA network adapter. The drawer uses theme text, 40 px chip targets and native decimal inputs. On the regular PPR route JavaScript is still required to reveal the streamed HTML.
