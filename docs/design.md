# Design

The template is a set of example layouts in one plain style. Start each slide from the closest example. A deck can add its own layouts, but it keeps the template's fonts, colors, type sizes, and spacing.

Follow the presenter's instructions if they differ from the examples. See [Authoring](authoring.md) for how to build and test the slides.

## Outline

Plan the order of the talk before writing slides. If the presenter has no order in mind, start with what the audience already knows. For a talk about a tool, explain the problem it solves first.

If a detail slows down the talk, ask the presenter whether to keep it, move it to an appendix, or leave it out. Add an appendix only if the presenter wants one. Put it after the closing slide, and open it with a divider that says only "Appendix".

## Content

- Use a short noun phrase that fits on one line for the title, such as "Request latency". Use a question only when you want the audience to think about the answer before you show it.
- Give people one main thing to look at: a figure, a table, a list, or code. If the title is not enough, add one sentence that says something the rest of the slide does not.
- Leave out subtitles, footers, and captions by default. The title slide can have one line about the talk. If a slide needs smaller text to fit, split it. Leave the space below short content empty.
- On a results slide, state the conclusion and show the evidence. Keep details that change the conclusion on the same slide. For example, if a method wins only when you exclude failed runs, show the results with and without those runs.
- Leave out a number if the presenter cannot explain what it measures, how it was measured, and why it matters.
- The audience assumes the results are correct, so put checks such as "all outputs matched" in the notes. File paths, version numbers, and other background details also belong there unless the audience needs them to understand the slide.
- Use the glossary for the project you are presenting. If there is none or a term is unclear, check the original paper, specification, or code. Use one name for each concept throughout the talk.

## Emphasis

In a figure, use the primary color for the main item and gray for what it is compared to. Keep flowcharts gray, and use labels and shapes to tell the parts apart.

In text and tables, use `<strong>` only for the words or the value that answer the slide's question. The template draws them in orange. In a table, highlight one column at most: the name of the main row, or the values that answer the question. If all the values matter equally, highlight none of them.

## Tables and charts

- Use a table when people compare exact values or short facts down each column. For names with their meanings or questions with their answers, use a [definition list](../src/template/slides/550/slide.svelte). Use a list for other facts, and do not put a list on the same slide as a table.
- Give each column a unit where needed. Keep cells to short phrases, because sentences are hard to scan. Six rows fit below a one-line sentence.
- Use a chart to show how much a value changed, or how it changes with time, load, or size. Put the exact numbers in the notes if people do not need them. Use the same scale across charts that people will compare. Label the baseline, units, and time period.
- Name the condition of every result. When two results differ in more than one condition, say so on the slide. If numbers are estimates, say so in the sentence above them.
- Check what each measurement includes. A program can finish sooner because it starts faster, even if it processes the same number of requests per second.

## Figures

Prefer [Mermaid](components/mermaid.md) for diagrams. Write SVG or HTML only when Mermaid cannot show the point, for example when the exact position of each mark matters.

Remove labels that repeat the title or text, and put the others next to the objects they describe. Show units with the values. Add a caption only when people would misread the figure without it. Put other test conditions in the notes.

If a figure has too much detail, crop it to the part you want to explain. If people need to see where that part fits, show the whole figure first.

When the same diagram appears on several slides, keep each object in the same place and at the same size. Dim the parts that are not active.

Choose a readable theme in the source app before taking a screenshot. Keep its original colors, and leave out borders, because they make a screenshot look like a live control.

## Code

Use code from the project. Mark skipped lines with `// ...`. Break long calls between arguments. Use scrolling only when the presenter plans to walk through a longer example.

## Theme

Choose one Catppuccin theme for the room and save it with the deck. Check faint labels, thin lines, and colored text on the projector. Try a darker theme if they are hard to see.

## Motion and interaction

Decide what each step should show before adding animation. For example, when a request moves between two services, keep both services in place and move the request. Leave room for content that appears later, so the rest of the slide stays in place. Check what people see when the presenter goes back a step.

Put an optional demo below the slide that introduces it, and link to the site from that slide in case it fails to load.

Make every mouse action available from the keyboard, and show which control has focus. Describe the main point of each image in its alternative text. Check that people can follow the steps with reduced motion turned on.
