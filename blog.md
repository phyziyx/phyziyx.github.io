---
layout: default
title: Blog
description: Technical articles, tutorials, and thoughts.
permalink: /blog/
---

# Blog

Technical articles, tutorials, and thoughts.

<p class="page-actions"><a href="{{ '/tags/' | relative_url }}">Browse by tag →</a></p>

{% for post in site.posts %}

<article class="blog-item">
  <h2>
    <a href="{{ post.url | relative_url }}">
      {{ post.title | escape }}
    </a>
  </h2>

  <p class="post-meta">
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time>
    <span aria-hidden="true">·</span>
    <span>{% include reading-time.html content=post.content %}</span>
  </p>

  <p>{{ post.description | strip_html | truncate: 180 }}</p>

  {% include post-taxonomy.html post=post %}

  <a href="{{ post.url | relative_url }}">Read more →</a>
</article>

{% endfor %}
