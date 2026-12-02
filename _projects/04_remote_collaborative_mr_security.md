---
layout: page
publication_key: sajid2025juststop
permalink: /projects/04_remote_collaborative_mr_security/
title: Security Attacks in Remote Collaborative Mixed Reality
# Metadata only; update with project scope/status changes. See SEO.md.
seo_title: "Security Attacks in Collaborative Mixed Reality | Syed Ibrahim Mustafa Shah Bukhari"
seo_description: "A user study investigating how people recognize and respond to click-redirection, object-occlusion, and spatial-occlusion attacks in collaborative mixed reality."
img: assets/img/publication_preview/security.webp
abstract: >
  Remote collaborative mixed reality introduces attacks that exploit three-dimensional interaction and
  invisible virtual geometry. This project implemented latency, click-redirection, object-occlusion, and
  spatial-occlusion attacks in a collaborative HoloLens 2 environment and studied how users recognized,
  interpreted, and responded to them. Participants were generally less likely to recognize immersive
  attacks that exploited MR-specific interaction mechanics than attacks resembling familiar desktop-
  security failures. The findings identify a gap in user awareness and motivate clearer system feedback,
  training, and mitigations for maintaining trust in remote immersive collaboration.
importance: 3
site_visible: true
category: research
related_publications: false
---

{% include publication_details.liquid %}

**Topics:** Human computer interaction (HCI), interaction paradigms, mixed/augmented reality, human and societal aspects of security and privacy  

## Abstract

{{ page.abstract }}

<!--
## My contributions

- Contributed to the design and execution of the user study examining attack awareness and response.
- Supported study instrumentation, data collection, and experimental procedures in the HoloLens 2 collaborative environment.
- Analyzed study data and contributed to the interpretation of security-awareness findings.
- Contributed substantially to paper writing and revision.
-->

## Resources

- [Paper PDF]({{ site.data.publications[page.publication_key].pdf_url | relative_url }})
- [DOI](https://doi.org/10.1109/VR59515.2025.00085)
- [Presentation](https://www.youtube.com/watch?v=tfEGtoCRmb4)
- [Artifacts](https://github.com/mahasajid/MRattack)

## Citation

```bibtex
@inproceedings{sajid2025juststop,
  title     = {``Just stop doing everything for now!'': Understanding Security Attacks in Remote Collaborative Mixed Reality},
  author    = {Sajid, Maha and Bukhari, Syed Ibrahim Mustafa Shah and Ji, Bo and David-John, Brendan},
  booktitle = {2025 IEEE Conference on Virtual Reality and 3D User Interfaces (VR)},
  pages     = {623--633},
  year      = {2025},
  doi       = {10.1109/VR59515.2025.00085}
}
```
