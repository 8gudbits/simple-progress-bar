const { Plugin, parseYaml } = require("obsidian");

class SimpleProgressBarPlugin extends Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor(
      "simple-progress-bar",
      (source, element, context) => {
        let config;
        try {
          config = parseYaml(source);
        } catch (error) {
          this.displayError(element, "Cannot parse the YAML Format");
          return;
        }

        if (config.value === undefined) {
          this.displayError(element, "No value specified");
          return;
        }

        this.createProgressBar(element, config);
      }
    );
  }

  onunload() {}

  displayError(element, message) {
    element.createEl("div", { text: "Simple Progress Bar Error: " + message });
  }

  createProgressBar(element, barConfig) {
    const progressBar = element.createEl("progress");
    progressBar.value = barConfig.value;
    progressBar.max = barConfig.max || 100;

    if (barConfig.value === 0) {
      progressBar.style.border = "1px solid var(--background-modifier-border)";
      progressBar.style.backgroundColor = "transparent";
    }

    if (barConfig.width) {
      progressBar.style.width = barConfig.width;
    } else {
      progressBar.style.width = "100%";
    }

    if (barConfig.color) {
      progressBar.style.accentColor = barConfig.color;
    }

    element.style.padding = "8px 0";
    element.style.display = "flex";
    element.style.alignItems = "center";
    element.style.gap = "10px";

    if (barConfig.showPercentage) {
      const percentage = Math.round(
        (barConfig.value / (barConfig.max || 100)) * 100
      );
      const label = element.createEl("span", {
        text: `${percentage}%`,
        cls: "progress-bar-percentage",
      });
      label.style.minWidth = "40px";
      label.style.fontSize = "0.9em";
      label.style.color = "var(--text-muted)";
    }
  }
}

module.exports = SimpleProgressBarPlugin;
