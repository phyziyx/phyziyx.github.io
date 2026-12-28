---
layout: default
title: Home
permalink: /
---

# Hi!

Welcome to my site.

I'm Ali Khowaja, on the interwebs I go by Phyziyx (or "Phy" for short), a software engineer interested in writing scalable and efficient software.

You can find my thoughts on software engineering, technology, video games and building better software and products <a href="/blog">here!</a>

If you're interested in finding some good <a href="/books">books</a> to read, or just some <a href="/good-finds">useful material</a>!

## What I do

- Web Backend Development
- System Design
- Product Design
- Game Design and Development

## Work Availability

Open to remote opportunities or in-person opportunities in Karachi, Pakistan, with preference in Full-Stack Product Engineer / Systems Engineer, but open to other roles as well.  I enjoy ownership and being part of team where learning is valued and excellence is the goal.

## Tools and Technology

Primarily working as a full-stack engineer

- **Languages**: Go, C#, JavaScript/TypeScript (ECMAScript), Python 3
- **Databases**: SQL (MySQL 8.4+, MariaDB 11+, Postgres 17+, SQLite 3.x, Turso), NoSQL (MongoDB, Redis), Vector databases (Qdrant, pgvector)
- **AI**: PyTorch, LangChain, OpenAI, Scikit-Learn
- **Search**: ElasticSearch, Meilisearch
- **Frontend**: Tanstack suite, React.js 18+, Next.js 14+, React Router 6+, Vue.js 3
- **CI/CD**: GitHub Actions, GitLab CI/CD
- **Infrastructure/Ops**: Docker/Compose, PM2
- **Misc**: OpenTelemetry, PostHog

<!-- ## Featured Projects

Here are some of my featured projects.

###

A short description of your project.

[View project](https://github.com/yourusername/project-one)

### Project Two

A short description of another project.

[View project](https://github.com/yourusername/project-two) -->

## Writings

{% assign latest_posts = site.posts | slice: 0, 3 %}

{% for post in latest_posts %}

- [{{ post.title }}]({{ post.url | relative_url }})
  <small>{{ post.date | date: "%B %d, %Y" }}</small>
  {% endfor %}

[Read all posts →]({{ '/blog/' | relative_url }})
