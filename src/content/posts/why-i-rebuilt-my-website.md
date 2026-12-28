---
title: Why I rebuilt my website
date: 2027-01-04
description: I rebuilt my website to show my work as a software engineer.
topics: [ai-assisted-engineering, tooling]
projects: [website]
series: building-this-website
position: 1
draft: true
---

How strange it feels to write a blog post again after three years. In another language. On a website I built myself, with the help of [friendly robots](/colophon/#authorship).

For more than ten years, fabiofortkamp.com was a [WordPress](https://wordpress.com) blog. Between 2013 and 2024 I wrote about 340 posts there, mostly in Portuguese, about whatever was on my mind. Although I tried to come up with a "content strategy", there was no _point_ to the blog: it was just a place for me to write. Of course, 2013 was a very different time in the blogosphere, and I dreamt of being a full-time blogger. But I didn't have the discipline, the willpower or, quite frankly, the talent to be a famous blogger. So sometime in early 2024, I just stopped.

Now I'm feeling the urge to write again. And in 2026, almost 2027, my life is very different from 2013: I'm married to the same woman I was dating back then, we have kids, and I've finished my academic training and have a few jobs on my CV. It's very different even from 2024: I now live in Denmark!

And this site now has a point: to show my work as a software engineer. I've learned a lot in the past few years, developing software used by engineers designing oil wells and, in my recent research, software to simulate [packings of magnetic nanoparticles](/projects/dtu-postdoc/). I have some thoughts on building that kind of software, and they will appear here.

First of all, it did not make sense to keep a blog about programming on WordPress.com, where I had to write everything through a web app. Code samples were subpar there: it is clearly optimized for prose or photography. Moreover, it only had a notion of posts and pages, with lots of clicking to organize things.

## My history building things

I started programming, like most people, with programming classes in college. I used programming for some class projects in the final year, and during my internship I wrote VBA code for simulating a refrigeration system inside Excel (perhaps a story for another post).

During my Master's, I wrote code both to process and visualize numerical data (in Python) and to simulate the phenomenon I was studying and fit the results to a model (in MATLAB). My use of programming as a tool continued well into my PhD, where, in addition to the standard data analysis and visualization in Python that most modern engineering PhDs entail, I wrote Java programs to script COMSOL, a finite element method solver.

This is not my first experience building a website. There was the WordPress blog I mentioned above. Later, during a teaching position I held temporarily in Brazil, I got the urge to finally explore the R and R Markdown ecosystem, and built a website full of R Markdown documents for my class notes, complete with code samples the students could copy and paste. Unfortunately, that site is no longer live. I do remember, though, that I was constantly frustrated with using ready-made templates from the R Markdown community, without fully understanding what was going on. With five courses to teach, there wasn't much time to dive deeper.

After my teaching position, I got a job developing software used by real clients. My biggest project was a CLI simulation tool that was hooked up to a web app by another team, so again, I never got my hands dirty with programming for the web.

What I did do, however, was learn *a lot* about programming and the broader picture of software engineering as a craft.

The biggest lesson was about testing as a safety net. As I explored a large, unfamiliar codebase, I started tinkering with some parts, and the only way to ensure nothing would break was with tests. For each function, I tried to create a test that would pass if my mental model of the function was correct; I'd tweak and then see what happened.

I also emphasized physics-based testing. The simulator I developed exported JSON files, and my tests read the results and checked that they made physical sense. Now I could try optimizing the performance of one part, or simplifying the interface of another, with the certainty that the First Law of Thermodynamics wasn't being broken!

In fact, testing turned out to be even more important than I thought when building this website with AI: sometimes I don't check all the code that closely, and focus on understanding what the tests are doing. They are a signal that the intentions for the website are the correct ones.

## Why build it myself

Simply because I _want_ to build a website myself. I want to learn and practise web development. But I want to do it right, the nerdy way I usually do things, with a [data model](/projects/website/) designed for it (take a look around this website, with [Posts](/writing/), [Projects](/projects/), [Series](/series/building-this-website/)…) and a proper web framework, [Astro](https://astro.build).

All of this is much easier with [AI-assisted engineering](/topics/ai-assisted-engineering/), which is going to be a huge part of this website: both as the tooling I use to build and write it, and as a subject to study and master.

## What's next

This Post is Part 1 of [_Building this website_](/series/building-this-website/). In the next Parts I want to write about the data model, how prototyping helped me pick the design, and moving fabiofortkamp.com off WordPress. My old posts stay online, at [fabiofortkamp.wordpress.com](https://fabiofortkamp.wordpress.com).

In the meantime, why don't you take a look around my [projects](/projects/)?
