# Design

Check the slides from the back of the room. Make sure people can read the labels and follow the examples without zooming in.

Follow the presenter's instructions if they differ from the template examples. See [Authoring](authoring.md) for how to build and test the slides.

## Outline

Plan the order of the talk before writing individual slides. If the presenter has no order in mind, start with what the audience already knows. For a talk about a tool, explain the problem it solves first.

For example, when you describe a slow request, start with what the user did and how long the request took. Show the trace ID only if the audience needs it to find the request.

If a detail slows down the talk, ask the presenter whether to keep it, move it to an appendix, or leave it out. Add an appendix only if the presenter wants one.

## Slide text

Use a short noun phrase for the title. For example, use "Request latency" for a slide about response times. Use a question only when you want the audience to think about the answer before you show it. The template uses titles like "Start a deck" because it teaches a task.

A diagram or example can explain how a system works. If the diagram already shows the steps, skip the list of steps.

On a results slide, state the conclusion and show the evidence. Keep details that change the conclusion on the same slide. For example, if a method wins only when you exclude failed runs, show the results with and without those runs.

Use the glossary for the project you are presenting. If there is no glossary or a term is unclear, check the original paper, specification, or code. Use the same name for the same concept throughout the talk. If two terms sound similar, use an example to show the difference.

Put file paths, version numbers, and other background details in the speaker notes unless the audience needs them to understand the slide. See [Link](components/link.md) for how to cite a source.

## Comparisons

- Use a table when the audience needs exact values. Give each column a unit where needed. Use horizontal lines to separate groups of rows. Use a list for facts that have little in common.
- Use a chart to show how much a value changed. Use the same scale across charts that people will compare. Label the baseline, units, and time period. Say when numbers are examples rather than measurements.
- Check what each measurement includes. A program can finish sooner because it starts faster, even if it processes the same number of requests per second. Show startup time and processing time separately when the difference matters.

## Visual hierarchy

Choose what people should notice first. In a chart that compares two methods, put the values side by side and highlight the difference. If the title, labels, and every value all stand out, the audience has to search for the result.

Keep lines short enough that readers can find the next line easily. If a paragraph spans the whole slide, shorten it or narrow the text column. Use the same size for labels across slides. Shrinking one label can make it look less important than the others.

## Layout

Put a title above the content on most slides. A consistent layout helps people find the next point quickly. Change the layout to introduce a topic or pause on a result.

- Use a section divider when the talk moves to a new topic. A single example rarely needs its own divider.
- Give a sentence its own slide when the audience needs time to consider it before the next example.
- Feature one number when its meaning is clear with a short label and a baseline. If the result depends on several conditions, keep the comparison visible.
- Fill the slide with an image when people need to see details across the whole picture. Keep text away from the area you want them to inspect.

### Space and alignment

A slide with a one-line heading has about 1150 by 530 pixels for content. Allow space for 24 px body text and 18 px labels when planning a figure. See the [template sizes](../src/styles/overrides.css).

Even a chart with three bars may need the full slide width if the labels are long. Cut text that repeats the chart. If the slide is still too full, split it and keep the original font size.

Start the content directly below the title. Move extra subtitles to the notes. Keep titles and content aligned across slides. Leave empty space below short sections. Use two columns to compare items side by side. If readers cannot tell where to start in a grid, show one part at a time.

Keep essential steps in the main talk. Put optional demos below their introductions. If the presenter wants an appendix, put it below the closing slide. Include a link on the slide that introduces a live demo. The presenter can then open the site in a browser if it fails to load inside the slide.

## Figures

Check each figure on the 1280 by 720 slide with the title and text in place. Check that the smallest label and the thinnest line are still clear.

If a figure has too much detail, crop it to the part you want to explain. Keep the labels and scale. If people need to see where that part fits, show the whole figure first and point out the area you will enlarge.

Choose a readable theme in the source app before taking a screenshot. Keep the original colors in the slide.

When the same diagram appears on several slides, keep each object in the same place and at the same size. Dim the parts that are not active. Put labels next to the objects they describe. Use a legend if the labels would cover the data.

## Theme and typography

Choose one Catppuccin theme for the room and save it with the deck. A theme that looks good on a laptop can be hard to read on a projector. Check faint labels, thin lines, and colored text. Peach text on the Latte background can be hard to see. Try a darker theme if needed.

Titles and link icons use the primary color. Use `<strong>` to highlight important words in the secondary color. Limit text to these two accents so readers can find the important words quickly. Add labels or shapes so people can still tell items apart if the colors look alike. Keep the template fonts. The text and code fonts belong to the same family, so inline code blends into a sentence. The background helps readers recognize it as code.

## Code

Use code from the project. Mark skipped lines with `// ...`. Break long calls between arguments. Keep both lines in view when the audience needs to compare them. Use scrolling only when the presenter plans to walk through a longer example.

## Motion and interaction

Before adding animation, decide what each step should show. For example, when a request moves between two services, keep both services in place and move the request. Check what people see when the presenter goes back a step.

Let the presenter advance one step at a time. Leave room for content that appears later so the rest of the slide stays in place. When code changes, explain the change in a one-line caption. Skip the reverse animation if it adds no information.

Show diagrams and screenshots directly on the slide. A border around a screenshot can make it look like a live control. Use a panel to separate controls and error messages from the content they affect. When someone selects an item, highlight it in both the controls and the diagram. If the diagram fails to load, show the error where the diagram would appear.

Make every mouse action available from the keyboard. Show which control has focus. Describe the pan and zoom controls in text for screen readers. Describe the main point of each image in its alternative text. Check that people can follow the steps with reduced motion turned on.
