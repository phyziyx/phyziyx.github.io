---
layout: default
title: Books
permalink: /books/
---

# Books I've Read

A collection of books I've read over the years.

<div class="books-grid">
  {% for book in site.data.books %}

    <article class="book-card">
      {% if book.url %}
        <a href="{{ book.url }}" target="_blank" rel="noopener noreferrer">
      {% endif %}

        <img
          src="{{ book.cover | relative_url }}"
          alt="{{ book.title }} cover"
          loading="lazy"
        >

        <h3>{{ book.title }}</h3>

      {% if book.url %}
        </a>
      {% endif %}

      {% if book.author %}
        <p>{{ book.author }}</p>
      {% endif %}
    </article>

{% endfor %}

</div>
