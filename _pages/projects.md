---
layout: page
title: Projects
# Metadata only; keep representative of visible projects. See SEO.md.
seo_title: "Research Projects | Syed Ibrahim Mustafa Shah Bukhari"
seo_description: "Explore research projects by Syed Ibrahim Mustafa Shah Bukhari spanning human-computer interaction, privacy and security, vision-language model evaluation, and extended reality."
permalink: /projects/
description: Research projects that I have lead and/or contributed to.
nav: true
nav_order: 2
# display_categories: [work, fun]
horizontal: false
---

---
<!-- pages/projects.md -->
<div class="projects">
{% assign visible_projects = site.projects | where_exp: "project", "project.site_visible != false" %}
{% if site.enable_project_categories and page.display_categories %}
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = visible_projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}
{% else %}
  {% assign sorted_projects = visible_projects | sort: "importance" %}
  {% if page.horizontal %}
    <div class="container">
      <div class="row row-cols-1 row-cols-md-2">
      {% for project in sorted_projects %}
        {% include projects_horizontal.liquid %}
      {% endfor %}
      </div>
    </div>
  {% else %}
    <div class="row row-cols-1 row-cols-md-3">
      {% for project in sorted_projects %}
        {% include projects.liquid %}
      {% endfor %}
    </div>
  {% endif %}
{% endif %}
</div>

<script src="{{ '/assets/js/project-image-zoom.js' | relative_url }}" defer></script>
