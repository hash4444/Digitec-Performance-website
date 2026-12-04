# Public production baseline

**Captured 4 December 2026, 15:45:18–15:46:03 GST.** A fresh, read-only check made 82 GET and nine HEAD requests to the public domain, host and protocol variants, and the public Lovable address. Initial status and Location were captured directly. Redirect targets were captured as separate requests where applicable. The sample used at most two concurrent requests and made no booking, enquiry or authenticated request.

The [local response manifest](../../../../../release-qa.local/production-baseline/requests.json) records the exact request, method, timestamp, status, Location, content type, canonical, robots meta, HTML language, title, H1, bundle references and response SHA-256. The same local-only directory includes each decoded GET body, a header transcript filtered to delivery fields, and the capture script. Cookies are excluded. The HTTP status in the tables is the first response before following any Location.

**Refresh after authorization, 4 December 2026, 16:04:23–16:04:53 GST.** The 49-response follow-up reproduced all 47 overlapping observations and the pre-release live JS, CSS and sitemap fingerprints. The candidate JS returned 404. The sample also reconfirmed the tuning and representative retired and unknown homepage fallbacks, the preserved Mercedes oil redirects and four destination forms, and route-specific 200s on protected pages. This is the retained before-release state. [Fresh public HTTP results and CSV](../production-verification/03-production-http-results.md)

## Baseline outcome

- All 50 sampled valid or preserved-variant content GETs returned 200 with route-specific initial HTML. The declared canonical, robots meta, locale, title and H1 match the retained `cadfaf629a45897c5ed29ae84fe37206bd298801` build for all 50, including the 14 Mercedes commercial pages. The Tesla and Arabic BYD controls return their own 200 noindex documents.
- Fifteen initial GETs returned HTTP 200 with the English homepage canonical, title, H1 and normalized body text. These include both historical tuning URL forms, several known aliases, four sampled retired routes and four synthetic missing URLs. Raw body hashes vary across responses. The body comparison used normalized text with script, style, template, SVG and noscript contents excluded.
- Existing English broad Mercedes redirects returned 301 and both tested specific Mercedes oil aliases returned 308. Each of the eleven query-bearing GET/HEAD 3xx responses copied the raw query bytes, including the repeated key, encoded space and empty value. Both EN and AR oil page forms stayed 200 and declared their established slashless locale canonical.
- The sampled `/wp-login.php` access-control response was HTTP 403 with `noindex, nofollow` meta. Preserve existing access controls and verify the owner’s WAF configuration separately.

## Protected content and indexability

The paths in this table are on `https://digitecme.com`. Canonicals below use that same origin. **Index** is `index, follow, max-image-preview:large` meta and **Noindex** is `noindex, follow` meta. No probe carried an HTTP `X-Robots-Tag` header. The manifest preserves the exact title and H1 text with whitespace normalized and records the disposition per request.

| GET path | HTTP | Declared canonical path | HTML language | Meta robots | Title | H1 |
| --- | ---: | --- | --- | --- | --- | --- |
| `/` | 200 | `/` | en | Index | Digi-Tec Performance Center \| Independent Car Workshop Dubai | DIGI-TECPerformance Center |
| `/ar` | 200 | `/ar` | ar | Index | ديجي-تك \| ورشة سيارات مستقلة في دبي منذ 2002 | DIGI-TECمركز الأداء |
| `/services` | 200 | `/services` | en | Index | All Services \| DIGI-TEC Performance Center Dubai | Our Services |
| `/ar/services` | 200 | `/ar/services` | ar | Index | خدمات صيانة وإصلاح السيارات في دبي \| ديجي-تك | خدماتنا |
| `/brands` | 200 | `/brands` | en | Index | Luxury Car Brands We Service \| DIGI-TEC Dubai | Luxury & Performance Car Brands |
| `/ar/brands` | 200 | `/ar/brands` | ar | Index | علامات السيارات التي نخدمها \| ديجي-تك دبي | علامات السيارات الفاخرة وعالية الأداء |
| `/services/brake-repair-dubai` | 200 | `/services/brake-repair-dubai` | en | Index | Brake Repair Dubai \| Pads, Discs, Calipers & ABS \| Digitec | Brake Repair in Dubai |
| `/services/transmission-repair-dubai` | 200 | `/services/transmission-repair-dubai` | en | Index | Transmission Repair Dubai \| Gearbox Specialists \| DIGI-TEC | Transmission Repair & Gearbox Repair in Dubai |
| `/services/cadillac-cue-screen-repair-dubai` | 200 | `/services/cadillac-cue-screen-repair-dubai` | en | Index | Cadillac CUE Screen Repair & Replacement Dubai \| DIGI-TEC | Cadillac CUE Screen Repair & Replacement in Dubai |
| `/services/head-unit-repair-dubai` | 200 | `/services/head-unit-repair-dubai` | en | Index | Head Unit & Mercedes COMAND Repair Dubai \| DIGI-TEC | Head Unit & Mercedes COMAND Repair in Dubai |
| `/brands/range-rover-service-dubai` | 200 | `/brands/range-rover-service-dubai` | en | Index | Range Rover Service & Repair Dubai \| DIGITEC | Range Rover Service & Repair in Dubai |
| `/brands/tesla-service-dubai` | 200 | `/brands/tesla-service-dubai` | en | Index | Tesla Repair Dubai \| Digi-Tec | Tesla Repair & Service Dubai |
| `/ar/brands/byd-service-dubai` | 200 | `/ar/brands/byd-service-dubai` | ar | Index | إصلاح وصيانة BYD في دبي \| مركز ديجي-تك | BYD للإصلاح والصيانة في دبي |
| `/brands/mercedes-benz-service-dubai` | 200 | `/brands/mercedes-benz-service-dubai` | en | Index | Mercedes Service Dubai \| Maintenance & Repair \| DIGI-TEC | Mercedes-Benz Service in Dubai |
| `/ar/brands/mercedes-benz-service-dubai` | 200 | `/ar/brands/mercedes-benz-service-dubai` | ar | Index | صيانة مرسيدس في دبي \| الصيانة والإصلاح \| ديجي-تك | صيانة مرسيدس بنز في دبي |
| `/mercedes/models/e63-service-repair-dubai` | 200 | `/mercedes/models/e63-service-repair-dubai` | en | Index | Mercedes-AMG E63 Service & Repair Dubai \| Digi-Tec | Mercedes-AMG E63 Service & Repair Dubai |
| `/mercedes/problems/wont-start` | 200 | `/mercedes/problems/wont-start` | en | Index | Mercedes Won’t Start? No Power, No Crank & Jump-Start Guide | Mercedes Won't Start |
| `/mercedes/problems/engine-overheating` | 200 | `/mercedes/problems/engine-overheating` | en | Index | Mercedes Engine Overheating \| Stop & Diagnose Guide | Mercedes Engine Overheating |
| `/mercedes/problems/gearbox-jerking` | 200 | `/mercedes/problems/gearbox-jerking` | en | Index | Mercedes Gearbox Jerking \| 7G, 9G & AMG Guide | Mercedes Gearbox Jerking When Changing Gears |
| `/mercedes/problems/transmission-slipping` | 200 | `/mercedes/problems/transmission-slipping` | en | Index | Mercedes Transmission Slipping \| Signs & Diagnosis | Mercedes Transmission Slipping |
| `/tuning` | 200 | `/tuning` | en | Index | Car Tuning Dubai \| ECU Remapping & Chip Tuning \| DIGI-TEC | Car Tuning Dubai – ECU Remapping & Performance Tuning |
| `/ar/tuning` | 200 | `/ar/tuning` | ar | Index | تطوير أداء السيارات في دبي \| برمجة ECU وChip Tuning \| ديجي-تك | تطوير أداء السيارات في دبي – برمجة ECU وتحسين أداء المحرك |
| `/tuning/mercedes-amg-c63` | 200 | `/tuning/mercedes-amg-c63` | en | Index | Mercedes C63 Tuning Dubai \| W205 ECU Remap & Stages \| DIGI-TEC | Mercedes C63 Tuning & ECU Remapping in Dubai — W205 |
| `/vrx` | 200 | `/vrx` | en | Index | Mercedes V-Class VRX Consultation Dubai \| DIGI-TEC | Mercedes V-Class VRX Consultation |
| `/services/mercedes-audio-upgrade-dubai` | 200 | `/services/mercedes-audio-upgrade-dubai` | en | Index | Mercedes Stereo & Audio Upgrade Dubai \| DIGI-TEC | Mercedes Stereo & Audio Upgrades in Dubai |
| `/porsche/problems/pdk-jerking` | 200 | `/porsche/problems/pdk-jerking` | en | Index | Porsche PDK Jerking: Causes & Diagnosis \| Digi-Tec | Porsche PDK Jerking |
| `/brands/bmw-service-dubai/x5` | 200 | `/brands/bmw-service-dubai/x5` | en | Index | BMW X5 Service & Repair Dubai \| Digi-Tec Al Quoz | BMW X5 Service & Repair Dubai |
| `/brands/audi-service-dubai/rs6` | 200 | `/brands/audi-service-dubai/rs6` | en | Index | Audi RS6 Service & Repair Dubai \| Digi-Tec | Audi RS6 Service & Repair Dubai |
| `/brands/ferrari-service-dubai/488` | 200 | `/brands/ferrari-service-dubai/488` | en | Index | Ferrari 488 Service & Repair Dubai \| DIGI-TEC | Ferrari 488 Service & Repair Dubai |
| `/brands/tesla-service-dubai/battery-replacement` | 200 | `/brands/tesla-service-dubai/battery-replacement` | en | Noindex | Tesla Battery Replacement Dubai \| Digi-Tec | Tesla Battery Replacement Dubai |
| `/ar/brands/byd-service-dubai/transmission-repair` | 200 | `/ar/brands/byd-service-dubai/transmission-repair` | ar | Noindex | إصلاح ناقل الحركة BYD في دبي \| ديجي-تك | إصلاح ناقل الحركة BYD في دبي |
| `/services/mercedes-ac-repair-dubai` | 200 | `/services/mercedes-ac-repair-dubai` | en | Index | Mercedes AC Repair Dubai \| Cooling Assessment \| DIGI-TEC | Mercedes AC Repair in Dubai |
| `/services/mercedes-battery-replacement-dubai` | 200 | `/services/mercedes-battery-replacement-dubai` | en | Index | Mercedes Battery Replacement Dubai \| Digi-Tec | Mercedes Battery Testing & Replacement in Dubai |
| `/services/mercedes-body-repair-dubai` | 200 | `/services/mercedes-body-repair-dubai` | en | Index | Mercedes Body & Accident Repair Dubai \| Digi-Tec | Mercedes Body Repair & Paintwork in Dubai |
| `/services/mercedes-brake-repair-dubai` | 200 | `/services/mercedes-brake-repair-dubai` | en | Index | Mercedes Brake Repair & Service Dubai \| Digi-Tec | Mercedes Brake Repair & Service in Dubai |
| `/services/mercedes-diagnostics-dubai` | 200 | `/services/mercedes-diagnostics-dubai` | en | Index | Mercedes Diagnostics Dubai \| XENTRY Fault Tracing \| DIGI-TEC | Mercedes XENTRY Diagnostics & Coding in Dubai |
| `/services/mercedes-electrical-repair-dubai` | 200 | `/services/mercedes-electrical-repair-dubai` | en | Index | Mercedes Electrical Repair Dubai \| Wiring & Charging | Mercedes Electrical Repair & Fault Tracing in Dubai |
| `/services/mercedes-exhaust-repair-dubai` | 200 | `/services/mercedes-exhaust-repair-dubai` | en | Index | Mercedes Exhaust Repair Dubai \| Digi-Tec | Mercedes Exhaust Repair in Dubai |
| `/services/mercedes-fuel-system-repair-dubai` | 200 | `/services/mercedes-fuel-system-repair-dubai` | en | Index | Mercedes Fuel System Repair Dubai \| Pump & Injector Checks | Mercedes Fuel System Repair in Dubai |
| `/services/mercedes-mechanical-repair-dubai` | 200 | `/services/mercedes-mechanical-repair-dubai` | en | Index | Mercedes Engine & Mechanical Repair Dubai \| Digi-Tec | Mercedes Engine & Mechanical Repair in Dubai |
| `/services/mercedes-oil-change-dubai` | 200 | `/services/mercedes-oil-change-dubai` | en | Index | Mercedes Oil Change Dubai \| MB-Approved Oil \| Digi-Tec | Mercedes Oil Change in Dubai |
| `/services/mercedes-steering-repair-dubai` | 200 | `/services/mercedes-steering-repair-dubai` | en | Index | Mercedes Steering Repair Dubai \| Digi-Tec | Mercedes Steering Repair in Dubai |
| `/services/mercedes-suspension-repair-dubai` | 200 | `/services/mercedes-suspension-repair-dubai` | en | Index | Mercedes Suspension Repair Dubai \| AIRMATIC & ABC \| Digi-Tec | Mercedes Suspension & AIRMATIC Repair in Dubai |
| `/services/mercedes-tire-repair-dubai` | 200 | `/services/mercedes-tire-repair-dubai` | en | Index | Mercedes Tyre Repair Dubai \| Puncture & Pressure Checks | Mercedes Tyre Repair & Assessment in Dubai |
| `/services/mercedes-transmission-repair-dubai` | 200 | `/services/mercedes-transmission-repair-dubai` | en | Index | Mercedes Transmission & Gearbox Repair Dubai \| Digi-Tec | Mercedes Transmission & Gearbox Repair in Dubai |
| `/services/mercedes-oil-change-dubai/` | 200 | `/services/mercedes-oil-change-dubai` | en | Index | Mercedes Oil Change Dubai \| MB-Approved Oil \| Digi-Tec | Mercedes Oil Change in Dubai |
| `/ar/services/mercedes-oil-change-dubai` | 200 | `/ar/services/mercedes-oil-change-dubai` | ar | Index | تغيير زيت مرسيدس في دبي \| المواصفة الصحيحة \| ديجي تيك | تغيير زيت مرسيدس والفلتر في دبي |
| `/ar/services/mercedes-oil-change-dubai/` | 200 | `/ar/services/mercedes-oil-change-dubai` | ar | Index | تغيير زيت مرسيدس في دبي \| المواصفة الصحيحة \| ديجي تيك | تغيير زيت مرسيدس والفلتر في دبي |
| `/services/mercedes-oil-change-dubai` + query | 200 | `/services/mercedes-oil-change-dubai` | en | Index | Mercedes Oil Change Dubai \| MB-Approved Oil \| Digi-Tec | Mercedes Oil Change in Dubai |
| `/brands/mercedes-benz-service-dubai` + query | 200 | `/brands/mercedes-benz-service-dubai` | en | Index | Mercedes Service Dubai \| Maintenance & Repair \| DIGI-TEC | Mercedes-Benz Service in Dubai |

## Production routing before activation

The repeated test query is `utm_source=l12d-check&utm_source=repeat&gclid=demo%20code&empty=`. For each query-bearing 3xx response, the report shows the Location without repeating the query. The public Lovable-to-custom-host probe has no query.

| Request | Initial HTTP | Observed disposition |
| --- | ---: | --- |
| GET `/services/performance-tuning-dubai` | 200 | Homepage fallback, root canonical |
| GET `/services/performance-tuning-dubai/` + query | 200 | Homepage fallback, root canonical |
| GET `/services/mercedes-repair-dubai` + query | 301 | `https://digitecme.com/brands/mercedes-benz-service-dubai` + exact query |
| GET `/services/mercedes-service-dubai` + query | 301 | `https://digitecme.com/brands/mercedes-benz-service-dubai` + exact query |
| GET `/best-mercedes-workshop-dubai` + query | 301 | `https://digitecme.com/brands/mercedes-benz-service-dubai` + exact query |
| GET `/ar/services/mercedes-repair-dubai` + query | 200 | Homepage fallback, root canonical |
| GET `/brands/mercedes-benz-service-dubai/oil-change/` + query | 308 | `https://digitecme.com/services/mercedes-oil-change-dubai` + exact query |
| GET `/ar/brands/mercedes-benz-service-dubai/oil-change` + query | 308 | `https://digitecme.com/ar/services/mercedes-oil-change-dubai` + exact query |
| GET `/About/` | 200 | Homepage fallback, root canonical |
| GET `/services/transmission-services` + query | 200 | Homepage fallback, root canonical |
| GET `/ar/porsche/problems/pdk-jerking` + query | 200 | Homepage fallback, root canonical |
| GET `/ppf` + query | 200 | Homepage fallback, root canonical |
| GET `/brands/nissan-service-dubai` | 200 | Homepage fallback, root canonical |
| GET `/ar/brands/toyota-service-dubai` | 200 | Homepage fallback, root canonical |
| GET `/brands/lexus-service-dubai/ac-repair` | 200 | Homepage fallback, root canonical |
| GET `/ar/blog/nissan-best-workshop-dubai` | 200 | Homepage fallback, root canonical |
| GET `/l12d-baseline-dec04-2026-e9b1` | 200 | Homepage fallback, root canonical |
| GET `/ar/l12d-baseline-dec04-2026-e9b1` | 200 | Homepage fallback, root canonical |
| GET `/services/l12d-baseline-dec04-2026-e9b1` | 200 | Homepage fallback, root canonical |
| GET `/brands/bmw-service-dubai/l12d-baseline-dec04-2026-e9b1` | 200 | Homepage fallback, root canonical |
| GET `/wp-login.php` | 403 | Access-control response, meta `noindex, nofollow` |
| HEAD `/services/performance-tuning-dubai/` + query | 200 | — |
| HEAD `/services/mercedes-repair-dubai` + query | 301 | `https://digitecme.com/brands/mercedes-benz-service-dubai` + exact query |
| HEAD `/brands/mercedes-benz-service-dubai/oil-change/` + query | 308 | `https://digitecme.com/services/mercedes-oil-change-dubai` + exact query |
| HEAD `/brands/nissan-service-dubai` | 200 | — |
| HEAD `/l12d-baseline-dec04-2026-e9b1` | 200 | — |
| GET `https://www.digitecme.com/brands/mercedes-benz-service-dubai` + query | 301 | `https://digitecme.com/brands/mercedes-benz-service-dubai` + exact query |
| GET `https://www.digitecme.com/services/performance-tuning-dubai/` + query | 301 | `https://digitecme.com/services/performance-tuning-dubai/` + exact query |
| GET `http://www.digitecme.com/services/performance-tuning-dubai/` + query | 301 | `https://digitecme.com/services/performance-tuning-dubai/` + exact query |
| GET `http://digitecme.com/services/performance-tuning-dubai/` + query | 301 | `https://digitecme.com/services/performance-tuning-dubai/` + exact query |
| GET `https://dubai-performance-art.lovable.app/l12d-baseline-dec04-2026-e9b1` | 301 | `https://digitecme.com/l12d-baseline-dec04-2026-e9b1` |

The HTTP and www tuning requests normalize to the **apex alias itself**, which then serves homepage HTML under HTTP 200. An existing scheme or hostname redirect can therefore terminate before the proposed alias handling receives the request. Owner verification must establish the rule order and preserve the working oil aliases. The public Lovable address returned 301 to the same path on the custom domain and provides no direct-origin observation independent of Cloudflare.

## Sitemap, robots and asset fingerprints

The six captured byte streams below match the respective files in the retained `cadfaf6` production-matching build. Curl decoded transfer compression before hashing. The XML sitemap contains **1,005** `loc` entries. Both language homepages reference the same entry module and stylesheet. The live Worker and redirect paths returned downloadable bodies, which establish file availability.

| Public GET path | HTTP | Content type | SHA-256 | CF-Cache-Status |
| --- | ---: | --- | --- | --- |
| `/sitemap.xml` | 200 | application/xml | `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470` | DYNAMIC |
| `/robots.txt` | 200 | text/plain; charset=utf-8 | `316fd139d32b29bacc68cc42203497b411b5ea1d4e146d5b504eade02a3390f6` | BYPASS |
| `/assets/index-BqkFG-a3.js` | 200 | text/javascript; charset=utf-8 | `884b247671693fa9037bfab58e952f1e8450b2125c6be9698fa494831f032a0a` | BYPASS |
| `/assets/index-D0aJTkHa.css` | 200 | text/css; charset=utf-8 | `0e60e60c1768d2b5140706132bfac22102ab713a639d4d92f0bcc1bd2f1f4ab3` | BYPASS |
| `/_worker.js` | 200 | text/javascript; charset=utf-8 | `47208557115070b192a66e867c27be7b847b00a6304c25519fdb84033b7d1e45` | BYPASS |
| `/_redirects` | 200 | application/octet-stream | `56d28b946024731722a7ed710216a65077ec5e40400f22f9c3a1ffbc245d6c7f` | DYNAMIC |

The entry JS and CSS responses advertise `public, max-age=31536000, immutable`. Sampled homepage and specialist HTML responses advertise `no-cache, must-revalidate, max-age=0` and show `CF-Cache-Status: DYNAMIC`. These are measured response fields. Cloudflare configuration and purge state still require dashboard evidence.

## Hosting and rollback identity

- `Server: cloudflare` and `CF-Ray` were present. Sampled ray suffixes included AMS, CDG, DXB, FRA, HKG and LHR. These describe observed Cloudflare processing locations and do not identify an active Worker version.
- The captured public `x-deployment-id` values share the segment `e7ad6945-a58e-4bcd-bc50-e3f092fdc3ab`, with request-varying parts. The public bundle and XML fingerprints identify the bytes serving production and match the `cadfaf6` build.
- The historical activation record identifies Lovable project `b8255283-fdd9-4c2d-8b46-ccb596f695e1` with the branded address `dubai-performance-art.lovable.app`. This fresh public check corroborates the branded address’s relationship to the custom hostname. The current dashboard publishing branch, published snapshot ID, rollback-capable Lovable release and active Cloudflare Worker version and route assignments require the owner’s access. Public response tokens cannot substitute for those identifiers. [Prior activation evidence](../../../mercedes-oil-alias-redirect-2026-10-21.md), [Owner actions](07-owner-actions-required.md)
