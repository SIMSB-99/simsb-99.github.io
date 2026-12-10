---
layout: page
publication_key: ramirezsaffy2024visceral
permalink: /projects/06_visceral_interfaces/
title: Visceral Interfaces for Eye-Tracking Privacy Awareness in VR
# Metadata only; update with project scope/status changes. See SEO.md.
seo_title: "Eye-Tracking Privacy Awareness in VR | Syed Ibrahim Mustafa Shah Bukhari"
seo_description: "Research evaluating visceral interfaces that help people understand eye-tracking data collection and its privacy implications in virtual reality."
img: assets/img/publication_preview/visceral.webp
abstract: >
  Eye tracking supports interaction, rendering optimization, and adaptive experiences in VR, but gaze data
  can also reveal identity, behavior, and sensitive personal attributes. This project designed three
  visceral, in-experience interfaces intended to make eye-tracking data collection and its implications
  more understandable than conventional terms-of-service notices. A user study evaluated how people
  perceived these interfaces. Although some visualizations could be distracting, participants generally
  found them informative and supported making such privacy-awareness mechanisms available, even when not
  enabled continuously by default.
importance: 5
site_visible: true
category: research
related_publications: false
---

{% include publication_details.liquid %}

**Topics:** privacy notice, virtual reality, eye tracking  

## Abstract

{{ page.abstract }}

<!--
## My contributions

- Contributed to the design and conduct of the user study evaluating three visceral privacy interfaces.
- Supported study procedures, data collection, and analysis of participant perceptions.
- Contributed to interpretation of the findings and paper writing.
-->

## Resources

- [Paper PDF]({{ site.data.publications[page.publication_key].pdf_url | relative_url }})
- [DOI](https://doi.org/10.1109/ISMAR62088.2024.00054)
- [Supplementary Material]({{ '/assets/pdf/visceral-interfaces-ismar-2024-supplementary.pdf' | relative_url }})
- [Artifacts](https://version.cs.vt.edu/privateeye/visceral-notices)

## Citation

```bibtex
@inproceedings{ramirezsaffy2024visceral,
  title     = {Visceral Interfaces for Privacy Awareness of Eye Tracking in VR},
  author    = {Ramirez-Saffy, G. Nikki and Chelladurai, Pratheep Kumar and Vargas, Alances and Bukhari, Ibrahim and Selinger, Evan and Foster, Shaun and Heller, Brittan and David-John, Brendan},
  booktitle = {2024 IEEE International Symposium on Mixed and Augmented Reality (ISMAR)},
  pages     = {396--405},
  year      = {2024},
  doi       = {10.1109/ISMAR62088.2024.00054}
}
```
