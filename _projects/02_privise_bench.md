---
layout: page
publication_key: bukhari2026privise
permalink: /projects/02_privise_bench/
title: PriVisE-Bench
# Metadata only; keep aligned with the public preprint. See SEO.md.
seo_title: "PriVisE-Bench: Human-Grounded Contextual Privacy Reasoning in Vision-Language Models | Syed Ibrahim Mustafa Shah Bukhari"
seo_description: "PriVisE-Bench evaluates whether vision-language models’ whole-scene privacy judgments and reasoning align with human expectations across 1,069 images and 14 models."
img: assets/img/publication_preview/privise.webp
abstract: >
  Vision-language models can identify privacy-sensitive scenes without understanding the human concerns that make them sensitive. PriVisE-Bench evaluates whether models’ whole-scene privacy judgments and reasoning align with human expectations. The benchmark contains 1,069 images validated by three privacy and HCI experts. Across 14 models and 326,788 evaluation trials, few-shot examples and taxonomy guidance improve privacy-label prediction, but reasoning alignment remains challenging. Under few-shot taxonomy-guided prompting, 32.9% of predictions identify the correct privacy label while selecting a different rationale from humans. These findings reveal a privacy-reasoning gap: a model can appear correct while addressing the wrong human concern.
importance: 1
site_visible: true
category: research
related_publications: false
---

{% include publication_details.liquid %}

**Topics:** Vision-language models, contextual privacy, human-grounded evaluation, AI alignment  

## Abstract

{{ page.abstract }}

## Resources

- [Paper PDF]({{ site.data.publications[page.publication_key].pdf_url | relative_url }})
- [arXiv](https://arxiv.org/abs/2612.06516)
- [DOI](https://doi.org/10.48550/arXiv.2612.06516)

## Citation

```bibtex
@article{bukhari2026privise,
  title   = {PriVisE-Bench: Benchmarking Human-Grounded Contextual Privacy Reasoning of Vision Language Models over Whole-Scene Images},
  author  = {Bukhari, Syed Ibrahim Mustafa Shah and Chinnala, Amulya and Ji, Bo and David-John, Brendan},
  journal = {arXiv preprint arXiv:2612.06516},
  year    = {2026},
  doi     = {10.48550/arXiv.2612.06516},
  url     = {https://arxiv.org/abs/2612.06516}
}
```
