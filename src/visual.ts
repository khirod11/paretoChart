"use strict";

import powerbi from "powerbi-visuals-api";
import { FormattingSettingsService } from "powerbi-visuals-utils-formattingmodel";
import "./../style/visual.less";
import * as Plotly from "plotly.js-dist-min";

import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;

import { VisualFormattingSettingsModel } from "./settings";

export class Visual implements IVisual {
  private target: HTMLElement;
  private formattingSettings: VisualFormattingSettingsModel;
  private formattingSettingsService: FormattingSettingsService;

  constructor(options: VisualConstructorOptions) {
    this.formattingSettingsService = new FormattingSettingsService();
    this.target = options.element;
  }

  public update(options: VisualUpdateOptions) {
    this.formattingSettings =
      this.formattingSettingsService.populateFormattingSettingsModel(
        VisualFormattingSettingsModel,
        options.dataViews && options.dataViews[0] ? options.dataViews[0] : null
      );

    const dataView = options.dataViews && options.dataViews[0];
    let categories: string[] = [];
    let frequencies: number[] = [];

    if (dataView && dataView.categorical) {
      const categoryColumn = dataView.categorical.categories?.[0];
      const frequencyColumn = dataView.categorical.values?.[0];

      if (categoryColumn && frequencyColumn) {
        categories = categoryColumn.values.map((v) => v?.toString() ?? "");
        frequencies = frequencyColumn.values.map((v) => (v != null ? Number(v) : null) ?? 0);
      }
    }

    //Logic for cumulative percentage
    let total = 0;
    for (let i = 0; i < frequencies.length; i++) {
        total += frequencies[i];
    }

    let cumulative = 0;
    const cumulativePercent = [];
    for (let i = 0; i < frequencies.length; i++) {
        cumulative += frequencies[i];
        cumulativePercent[i] = (cumulative / total) * 100;
    }

    const barColor = this.formattingSettings.paretoChartCard.barColor.value.value;
    const lineColor = this.formattingSettings.paretoChartCard.lineColor.value.value;
    const lineWidth = this.formattingSettings.paretoChartCard.lineWidth.value;
    const chartTitle = this.formattingSettings.paretoChartCard.chartTitle.value;
    const xAxisTitle = this.formattingSettings.paretoChartCard.xAxisTitle.value;
    const yAxisTitle = this.formattingSettings.paretoChartCard.yAxisTitle.value;
    const y2AxisTitle = this.formattingSettings.paretoChartCard.y2AxisTitle.value;

    //Create Plotly traces
    const traceBars = {
      x: categories,
      y: frequencies,
      type: "bar",
      name: "Frequency",
      marker: { color: barColor, line: { color: "rgb(8,48,107)", width: 1.5 } },
      yaxis: "y1"
    };

    const traceLine = {
      x: categories,
      y: cumulativePercent,
      type: "scatter",
      mode: "lines+markers",
      name: "Cumulative %",
      marker: { color: lineColor },
      line: { width: lineWidth, color: lineColor },
      yaxis: "y2"
    };

    const data = [traceBars, traceLine];

    const layout = {
      title: chartTitle,
      xaxis: {
        title: xAxisTitle,
        tickfont: { size: 14, family: "Arial", color: "#000000" }
      },
      yaxis: { title: yAxisTitle },
      yaxis2: {
        title: y2AxisTitle,
        overlaying: "y",
        side: "right",
        range: [0, 100]
      },
      legend: {
        orientation: "h",
        x: 0.3,
        y: -0.1,
        bordercolor: "#000000",
        borderwidth: 1,
        font: { family: "Arial", size: 14, color: "#000000" }
      }
    };

    Plotly.newPlot(this.target, data, layout);
  }

  public getFormattingModel(): powerbi.visuals.FormattingModel {
    return this.formattingSettingsService.buildFormattingModel(this.formattingSettings);
  }
}
