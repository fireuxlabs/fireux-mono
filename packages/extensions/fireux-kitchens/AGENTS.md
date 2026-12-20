<!-- packages/extensions/fireux-kitchens/AGENTS.md -->
# Working in FireUX Kitchens

Follow the [Kitchen identity scope](README.md#kitchen-identity). Verify the
meaning of Kitchen visibility before exposing its editor. Scope Item and Menu
operations to the selected Kitchen. Item availability must never rewrite Menu composition.
Use the [Misebox Item contract](../../ecosystem/fireux-misebox/README.md#misebox-item)
for optional hospitality presentation.

The verified account’s server-controlled Misebox AppUser Kitchen reference
authorises reads and edits. Write it atomically with the Kitchen and recheck
it inside write transactions. Historical assignments, grants and Team schedules
confer no access. Review advanced security and Team roles before production.
Approve public capability results before exposing internal data or workflows.
