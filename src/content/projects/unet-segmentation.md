---
title: "U-Net Based Multi-Organ CT Segmentation"
subtitle: "FLARE21 Abdominal CT Segmentation"
category: "Computer Vision"
status: "Research Project"
priority: 2
featured: true
stack:
  - Python
  - PyTorch
  - U-Net
  - Medical Image Segmentation
links:
  github: "https://github.com/samirmahmud28/unet-multi-organ-segmentation-flare21"
visualMotif: "segmentation"
coverImage:
  src: "/projects/unet-segmentation/FLARE21_Segmentation_results.png"
  alt: "FLARE21 abdominal CT segmentation comparison with CT image, ground truth mask, and predicted mask."
  caption: "CT image, ground truth mask, and predicted mask comparison."
gallery:
  - src: "/projects/unet-segmentation/FLARE21_Segmentation_results.png"
    alt: "U-Net segmentation result comparing abdominal CT image, ground truth organ mask, and predicted organ mask."
    caption: "Qualitative segmentation result: CT slice, ground truth mask, and predicted mask."
    emphasis: true
summary: "My computer vision project for FLARE21 abdominal CT scans, including 3D-to-2D axial preprocessing, mask generation, training, validation, and qualitative error analysis."
highlights:
  - "Validation reached 0.966 macro Dice/F1 and 0.934 macro IoU on foreground organ classes."
  - "Evaluation included confusion matrices and qualitative mask overlays."
  - "The pipeline covers preprocessing, mask generation, training, validation, and review."
---

## Goal

This project explores multi-organ segmentation on FLARE21 abdominal CT data using a U-Net based workflow. The goal was not only to train a model, but to build a complete path from medical volume data to measurable segmentation results.

## What I focused on

The work includes 3D-to-2D axial preprocessing, mask generation, model training, validation, and qualitative review. The validation pass uses foreground-class macro Dice/F1 and macro IoU, along with confusion matrices and mask overlays.

## What it shows

This project shows applied computer vision practice beyond a model notebook. It demonstrates data preparation, metric-based evaluation, and the habit of checking segmentation quality visually instead of relying only on a final score.
