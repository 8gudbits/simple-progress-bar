# simple-progress-bar

Simple progress bar plugin for Obsidian note taking app.

# Preview

![preview.png](/preview.png)

# How to get

Download this project, copy the `spbar` folder into your `.obsidian/plugins` directory,  then go to `Settings` > `Community Plugins` and enable it.

# Usage

Create a code block with the `simple-progress-bar` tag and define your progress bar using YAML:

````md
```simple-progress-bar
value: 45
max: 100
width: 100%
showPercentage: true
```
````

- `value`: current progress (required)
- `max`: total value (default: 100)
- `width`: width (optional)
- `showPercentage`: display percentage label (true/false)

