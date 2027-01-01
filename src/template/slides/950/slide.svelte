<h2>Table steps</h2>

<div class="column">
  <p>Press the right arrow to highlight each row in turn. A fourth press restores full brightness.</p>

  <table>
    <thead>
      <tr>
        <th>Step</th>
        <th class="numeric">First search</th>
        <th class="numeric">Repeated search</th>
      </tr>
    </thead>
    <tbody class="focus-steps">
      <tr class="fragment">
        <td>Read the cache</td>
        <td class="numeric">10 ms</td>
        <td class="numeric">10 ms</td>
      </tr>
      <tr class="fragment">
        <td>Read the database</td>
        <td class="numeric">900 ms</td>
        <td class="numeric">0 ms</td>
      </tr>
      <tr class="fragment">
        <td>Build the page</td>
        <td class="numeric">290 ms</td>
        <td class="numeric">200 ms</td>
      </tr>
    </tbody>
  </table>

  <p class="fragment">The cache saves the 900 ms in the database.</p>
</div>
