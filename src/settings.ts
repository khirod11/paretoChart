"use strict";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;
import ColorPicker = formattingSettings.ColorPicker;
import NumUpDown = formattingSettings.NumUpDown;
import TextInput = formattingSettings.TextInput;

/**
 * Pareto Chart Formatting Card
 */
class ParetoChartCardSettings extends FormattingSettingsCard {
    barColor = new ColorPicker({
        name: "barColor",
        displayName: "Bar Color",
        value: { value: "#2e9a39" }
    });

    lineColor = new ColorPicker({
        name: "lineColor",
        displayName: "Cumulative Line Color",
        value: { value: "#FFA500" } 
    });

    lineWidth = new NumUpDown({
        name: "lineWidth",
        displayName: "Line Width",
        value: 3
    });

    chartTitle = new TextInput({
        name: "chartTitle",
        displayName: "Chart Title",
        value: "Pareto Chart",
        placeholder: "Enter chart title"
    });

    xAxisTitle = new TextInput({
        name: "xAxisTitle",
        displayName: "X Axis Title",
        value: "Defect Type",
        placeholder: "Enter X Axis title"
    });

    yAxisTitle = new TextInput({
        name: "yAxisTitle",
        displayName: "Y Axis Title",
        value: "Frequency",
        placeholder: "Enter Y Axis title"
    });

    y2AxisTitle = new TextInput({
        name: "y2AxisTitle",
        displayName: "Y2 Axis Title",
        value: "Cumulative %",
        placeholder: "Enter Y2 Axis title"
    });

    name: string = "paretoChart";
    displayName: string = "Pareto Chart";
    slices: Array<FormattingSettingsSlice> = [
        this.barColor,
        this.lineColor,
        this.lineWidth,
        this.chartTitle,
        this.xAxisTitle,
        this.yAxisTitle,
        this.y2AxisTitle
    ];
}

/**
 * Visual formatting settings model
 */
export class VisualFormattingSettingsModel extends FormattingSettingsModel {
    paretoChartCard = new ParetoChartCardSettings();
    cards = [this.paretoChartCard];
}
