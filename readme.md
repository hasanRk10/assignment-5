<!-- What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll? -->
The differences between geltElementById, getElementsByClassname, and querySelector/ querySelectorAll lie in their selection criteria, return types and liveness of the returned collections.
1. Selection Criteria:
getElementById(id):
Selects a single element based on its unique id attribute. It is specific to IDs.
getElementsByClassName(className):
Selects all elements that possess a specific class name. It is specific to class names.
querySelector(selector):
Selects the first element that matches a specified CSS selector. This allows for highly flexible selection based on IDs (#myId), classes (.myClass), tag names (div), attributes ([data-attribute]), or any combination of these, just like in CSS. 
querySelectorAll(selector):
Selects all elements that match a specified CSS selector. Similar to querySelector, it offers broad selection capabilities using CSS selectors.
2. Return Type:
getElementById:
Returns a single Element object if found, or null if no element with the given ID exists.
getElementsByClassName:
Returns a "live" HTMLCollection of elements. "Live" means the collection automatically updates if elements matching the class are added or removed from the DOM.
querySelector:
Returns a single Element object if found, or null if no element matches the selector.
querySelectorAll:
Returns a "static" NodeList of elements. "Static" means the collection does not update automatically if the DOM changes after the initial selection.
3. Liveness of Collections:
getElementsByClassName: Returns a live HTMLCollection.
querySelectorAll: Returns a static NodeList.
In summary:
getElementById is for precise selection of a single element by its unique ID.
getElementsByClassName is for selecting multiple elements by a common class name, returning a live collection.
querySelector and querySelectorAll offer the most versatile selection using CSS selectors, with querySelector returning the first match and querySelectorAll returning all matches in a static NodeList. querySelector and querySelectorAll are generally preferred for their flexibility and modern API, while getElementById offers potentially faster performance for ID-based lookups.
<!-- What is Event Bubbling and how does it work? -->
Event bubbling is the process where an event starts from the deepset (innermost)
target element and then "bubbles up" to its ancestors (parent, grandparent, etc) until it reches the document.
<!-- What is Event Delegation in JavaScript? Why is it useful? -->
Event Delegation is technique where you attach a single event listerner to a parent
element, instead of adding listeners to multiple child elements individually.
Because of event bubbling, the parent can "catch" events that happen on itsh children.

1. Performnce
    *Reduces memory usage.
    *Faster when working with large lists, tables, grids, etc.
    