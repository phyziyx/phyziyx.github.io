---
layout: default
title: Tags
description: Posts grouped by category and tag.
permalink: /tags/
---

# Tags

Browse posts by category or tag.

{% assign categories = site.categories | sort %}
{% assign tags = site.tags | sort %}

{% if categories.size > 0 %}
{% include taxonomy-index.html entries=categories kind="category" heading="Categories" %}
{% endif %}

{% if tags.size > 0 %}
{% include taxonomy-index.html entries=tags kind="tag" heading="Tags" %}
{% endif %}
