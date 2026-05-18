---
title: "Text-to-Motion Robot Navigation"
subtitle: "Webots Simulation with A* Path Planning"
category: "Robotics"
status: "Simulation Project"
priority: 3
featured: true
stack:
  - Python
  - Webots
  - A*
  - Differential Drive
links:
  github: "https://github.com/SamirMahmud28/text-to-motion-robot"
visualMotif: "robot-grid"
summary: "My robotics simulation project that converts natural-language commands into A* paths on a 12x10 occupancy grid and executes closed-loop waypoint tracking in Webots."
highlights:
  - "Single- and multi-step navigation tasks were tested under configurable motion noise."
  - "Waypoint convergence reached within 0.08 m in 16-obstacle environments."
  - "The system combines natural-language command parsing, path planning, and waypoint execution."
---

## Goal

This project connects natural-language commands with classical robot navigation in simulation. The goal was to convert text instructions into grid goals, plan a route with A*, and execute waypoint tracking inside Webots.

## What I focused on

The simulation uses a 12x10 occupancy grid with configurable obstacles and motion noise. Navigation tasks include both single-step and multi-step commands, so the system has to parse intent, plan a path, and drive the robot toward each waypoint.

## What it shows

The project shows how I think about robotics as a full pipeline: command interpretation, environment representation, path planning, and control evaluation. It also gives the portfolio a systems-oriented project outside web and LLM work.
