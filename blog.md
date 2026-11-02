---
layout: default
title: Blog
permalink: /blog/
---

# Blog

Technical articles, tutorials, and thoughts.

{% for post in site.posts %}

<article class="blog-item">
  <h2>
    <a href="{{ post.url | relative_url }}">
      {{ post.title }}
    </a>
  </h2>

  <p class="post-meta">
    {{ post.date | date: "%B %d, %Y" }}
  </p>

  <p>{{ post.description | strip_html | truncate: 180 }}</p>

<a href="{{ post.url | relative_url }}">Read more →</a>

</article>

{% endfor %}
