---
layout: default
title: Good Finds
description: Blogs, talks and threads worth your time.
permalink: /good-finds/
---

# Good Finds

Things I keep coming back to: writing, talks and threads that changed how I
think about software.

{% for section in site.data.good_finds %}
{% if section.items.size > 0 %}
<section class="finds-section">
<h2>{{ section.category | escape }}</h2>
<ul class="finds-list">
{% for item in section.items %}
<li class="find-item">
<a class="find-title" href="{{ item.url | relative_url }}" target="_blank" rel="noopener noreferrer">{{ item.title | escape }}</a>
{% if item.author %}<p class="find-meta">{{ item.author | escape }}</p>{% endif %}
{% if item.note %}<p class="find-note">{{ item.note | escape }}</p>{% endif %}
</li>
{% endfor %}
</ul>
</section>
{% endif %}
{% endfor %}
