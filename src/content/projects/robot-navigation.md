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
coverImage:
  src: "/projects/robot-navigation/fig04_trajectory_library.png"
  alt: "Robot navigation trajectory plot showing executed path and compressed A star waypoints to the library goal."
  caption: "Executed trajectory compared with compressed A* waypoints."
gallery:
  - src: "/projects/robot-navigation/fig01_system_architecture.png"
    alt: "System architecture from text command through parser, navigation tasks, A star grid planner, waypoint tracker, and differential drive robot."
    caption: "System architecture from text command to differential-drive robot execution."
  - src: "/projects/robot-navigation/fig02_grid_map_landmarks.png"
    alt: "Occupancy grid with obstacles and named landmarks including start, office, storage, lab, library, and charging station."
    caption: "Occupancy grid with obstacles and semantic landmarks."
  - src: "/projects/robot-navigation/fig03_astar_path_library.png"
    alt: "A star planned path from the start location to the library landmark on the occupancy grid."
    caption: "A* path from start to the library target."
  - src: "/projects/robot-navigation/fig04_trajectory_library.png"
    alt: "Standalone library navigation trajectory showing executed path and compressed A star waypoints."
    caption: "Executed trajectory against compressed A* waypoints."
    emphasis: true
  - src: "/projects/robot-navigation/fig06_feedback_controller.png"
    alt: "Feedback controller block diagram for differential-drive waypoint tracking."
    caption: "Feedback controller used for waypoint tracking."
  - src: "/projects/robot-navigation/fig08_noise_response.png"
    alt: "Robot navigation response under configurable motion noise."
    caption: "Noise response used to check robustness."
  - src: "/projects/robot-navigation/fig09_parser_output.png"
    alt: "Parser output for text-to-motion robot navigation commands."
    caption: "Parser output connecting language commands to navigation tasks."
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
