import { DxcBulletedList, DxcFlex, DxcHeading, DxcLink, DxcParagraph, DxcTable } from "@dxc-technology/halstack-react";
import QuickNavContainer from "@/common/QuickNavContainer";
import DocFooter from "@/common/DocFooter";
import Image from "@/common/Image";
import Link from "next/link";
import modalsAnatomy from "./images/modals_anatomy.png";
import modalName from "./images/modal_name.png";
import modalQuantify from "./images/modal_quantify.png";
import modalConsequences from "./images/modal_consequences.png";
import modalButtons from "./images/modal_buttons.png";
import modalCancel from "./images/modal_cancel.png";
import modalDestructive from "./images/modal_destructive.png";
import modalWarning from "./images/modal_warning.png";
import Figure from "@/common/Figure";
import Code from "@/common/Code";
import PageHeading from "@/common/PageHeading";

const sections = [
  {
    title: "Overview",
    content: (
      <>
        <DxcParagraph>
          A confirmation modal interrupts the user before an action that loses something, and asks them to confirm it or
          step back. It is the last point at which a mistake is still free, which makes it valuable exactly in
          proportion to how rarely it appears: a modal shown before every action is clicked through by reflex, including
          the one time it mattered.
        </DxcParagraph>
        <DxcParagraph>
          The pattern has two variants, and the difference between them is not tone but consequence. The{" "}
          <strong>destructive</strong>
          variant confirms actions that permanently take away something that already exists, such as deleting a record
          or revoking someone’s access. The <strong>warning</strong> variant confirms actions that abandon something
          that was never saved, or that can be redone, such as discarding changes or leaving a form halfway. Using the
          destructive variant for a discard teaches users that red does not really mean permanent; using the warning
          variant for a delete hides a point of no return behind a yellow that asks them only to pause.
        </DxcParagraph>
        <DxcParagraph>
          Most of the value of the pattern is in its words. A user reading a confirmation modal is in a hurry and
          already intends to proceed, so the title, the button labels and the verb they share have to say exactly what
          is about to happen, to which object, and how much of it. This page therefore spends as much time on content as
          on layout.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Anatomy",
    content: (
      <>
        <Image src={modalsAnatomy} alt="Modals anatomy" />
        <DxcBulletedList type="number">
          <DxcBulletedList.Item>
            <strong>Title:</strong> A short, bolded text that provides a concise summary of the alert's content, making
            it easy for users to grasp its importance at a glance.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Description:</strong> The detailed text within the alert that provides context or additional
            information about the message, ensuring clarity for the user.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Primary action:</strong> The button that confirms the destructive or abandonment action. It repeats
            the verb from the title.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Secondary action:</strong> The safe way out, which keeps everything as it was. Its label says where
            the user stays or keeps (“Stay on Page”, “Keep editing”, “Keep subscription”) or simply “Cancel”.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Close action:</strong> An interactive button that allows the user to dismiss the alert.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "When to use",
    content: (
      <DxcBulletedList>
        <DxcBulletedList.Item>
          Use before an action that permanently deletes or removes something the user, or someone else, cannot get back.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Use before an action that throws away unsaved work the user has invested real effort in, such as a long form
          or a multi-step flow.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Use when an action has consequences beyond the current screen that the user cannot see, such as dependent
          records, other people’s access, or billing.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Use when an action affects many objects at once, where the count is the information the user is most likely to
          have wrong.
        </DxcBulletedList.Item>
      </DxcBulletedList>
    ),
  },
  {
    title: "When not to use",
    content: (
      <DxcBulletedList>
        <DxcBulletedList.Item>
          Don’t use when the action can be undone. Perform it, and offer an undo in a <code>Toast</code> instead, which
          costs nothing to the user who meant it.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don’t use when nothing would be lost, for example closing a form with no changes or a read-only view. A modal
          with nothing at stake teaches users to dismiss modals.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don’t use for routine, frequent actions. Repeated confirmation becomes muscle memory, and muscle memory
          confirms the wrong one too.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don’t use to report the result of an action. A confirmation asks before; success and failure afterwards belong
          to the <code>Toast</code> or an inline <code>Alert</code>.
        </DxcBulletedList.Item>
      </DxcBulletedList>
    ),
  },
  {
    title: "Variants",
    content: (
      <>
        <DxcParagraph>
          The two variants share a structure and differ in colour, icon and what they are allowed to confirm. Choose the
          variant by what happens to the object, never by how serious the action feels.
        </DxcParagraph>
        <DxcTable>
          <thead>
            <tr>
              <th>Variant</th>
              <th>Usage</th>
              <th>Context</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Destructive</td>
              <td>
                Use when the action permanently takes away something that already exists and cannot be recovered from
                where the user is.
              </td>
              <td>
                Error semantic (red). Typical verbs: Delete, and Remove when the removal has effects the user cannot
                undo themselves.
              </td>
            </tr>
            <tr>
              <td>Warning</td>
              <td>
                Use when the action abandons unsaved work, reverts values or stops a process, and what is lost can be
                redone or recreated.
              </td>
              <td>Warning semantic (yellow). Typical verbs: Discard, Leave, Clear, Reset, Cancel.</td>
            </tr>
          </tbody>
        </DxcTable>
      </>
    ),
  },
  {
    title: "Best practices",
    content: (
      <>
        <DxcHeading level={4} text="Use confirmation modals selectively" />
        <DxcParagraph>
          A confirmation is only effective when it is unexpected. Reserve it for actions whose result is severe,
          irreversible or far reaching, and let every other action happen immediately. Each unnecessary confirmation
          weakens the necessary ones, because users learn to dismiss the modal before reading it.
        </DxcParagraph>
        <DxcHeading level={4} text="Name the action and the object" />
        <DxcParagraph>
          The title is often the only text a user reads before deciding. It has to state on its own what is about to
          happen and to what, so the decision can be made without reading the description. A title that asks only for
          agreement forces the user to remember what triggered the modal, and most will assume rather than check.
        </DxcParagraph>
        <Figure caption="Do: name the action and the object in the title, so the decision is clear without reading further. Don’t: use a generic question that forces the user to remember what they clicked.">
          <Image src={modalName} alt="Example of a modal naming pattern" />
        </Figure>
        <DxcHeading level={4} text="Pick the verb by what happens to the object, not by tone" />
        <DxcParagraph>
          Each verb describes a specific outcome, and that outcome should be the same across the product and in every
          product. Choosing a verb because it sounds softer or more serious breaks that consistency, and users stop
          being able to predict the result of an action from its name.
        </DxcParagraph>
        <DxcTable>
          <thead>
            <tr>
              <th>Action</th>
              <th>What happens to the object</th>
              <th>When to use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Delete</td>
              <td>The object stops existing across the system</td>
              <td>Deleting an existing saved record or object</td>
            </tr>
            <tr>
              <td>Discard</td>
              <td>Unsaved changes or drafts are lost</td>
              <td>Leaving unsaved changes or drafts</td>
            </tr>
            <tr>
              <td>Remove</td>
              <td>Leaves a container but still exists</td>
              <td>Detaching an item from a collection or association</td>
            </tr>
            <tr>
              <td>Clear</td>
              <td>Content is emptied; the container stays</td>
              <td>Emptying a field or selection</td>
            </tr>
            <tr>
              <td>Reset</td>
              <td>Returns to default values</td>
              <td>Restoring original or default values</td>
            </tr>
            <tr>
              <td>Cancel</td>
              <td>A process stops or a flow is abandoned</td>
              <td>Stopping an ongoing action or workflow</td>
            </tr>
          </tbody>
        </DxcTable>
        <DxcHeading level={4} text="Quantify what is lost" />
        <DxcParagraph>
          Generic warnings are recognised as boilerplate and skipped. A specific amount, name or scope is read as
          information, and it lets the user check the action against what they intended. This matters most with
          selections and bulk actions, where the user is most likely to be wrong about how much is affected.
        </DxcParagraph>
        <Figure caption="Do: state the exact number, name or scope of what will be lost. Don’t: use a generic warning that could apply to any action">
          <Image src={modalQuantify} alt="Example of a modal quantify pattern" />
        </Figure>
        <DxcHeading level={4} text="Explain consequences beyond the screen" />
        <DxcParagraph>
          Users can judge what they see, but not what happens elsewhere as a result. Effects on related data, on other
          people, on billing or on schedules are invisible from the current screen, and they are often the consequences
          that matter most. The modal is the last chance to make them visible before they happen.
        </DxcParagraph>
        <Figure caption="Do: mention the effects on related records, people or billing in the description. Don’t: describe only the object on screen and leave out the effects the user can’t see.">
          <Image src={modalConsequences} alt="Example of a modal consequences pattern" />
        </Figure>
        <DxcHeading level={4} text="Write buttons that work on their own" />
        <DxcParagraph>
          Buttons are frequently the only part of the modal a user reads. Each label should describe its outcome without
          depending on the title or the description, so that choosing a button is an informed decision even when the
          rest is skipped. Generic affirmatives make the user rely on a question they may not have read.
        </DxcParagraph>
        <Figure caption="Do: label the primary action with the same verb as the title, plus the object. Don’t: use generic labels such as Yes, No or OK, which depend on a question the user may not have read.">
          <Image src={modalButtons} alt="Example of a modal buttons pattern" />
        </Figure>
        <DxcHeading level={4} text="Never show two “Cancel” buttons" />
        <DxcParagraph>
          When two actions share a label but have opposite effects, the user has to work out which one is which, and
          under time pressure they often get it wrong. Every action in the modal needs a label that is unique and
          describes its own result. This is most likely to fail when the action being confirmed is itself a
          cancellation.
        </DxcParagraph>
        <Figure caption="Do: label the safe action by what the user keeps when the confirmed action is a cancellation. Don’t: use Cancel for both actions, so that the same word has opposite effects.">
          <Image src={modalCancel} alt="Example of a modal cancel pattern" />
        </Figure>
        <DxcHeading level={4} text="Reserve extra friction for the largest losses" />
        <DxcParagraph>
          Some actions are severe enough that a single click is not a reliable sign of intent. For those, an additional
          deliberate step confirms that the user understands exactly what they are about to lose. Extra friction keeps
          its value only while it is rare; applied widely, it becomes a routine the user completes without thinking.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Destructive variant",
    content: (
      <>
        <DxcParagraph>
          The destructive variant confirms an action that{" "}
          <strong>removes something that already exists, permanently.</strong> It uses the error semantic, and its
          primary action is styled as destructive so the point of no return is visible before the user reads a word.
        </DxcParagraph>
        <Figure caption="A destructive confirmation for deleting a single record.">
          <Image src={modalDestructive} alt="Example of a modal destructive variant" />
        </Figure>
      </>
    ),
    subSections: [
      {
        title: "When to use",
        content: (
          <DxcBulletedList>
            <DxcBulletedList.Item>Permanently deleting an existing record, item, or document.</DxcBulletedList.Item>
            <DxcBulletedList.Item>Deleting multiple selected records in bulk.</DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Removing attachments or associated information that cannot be easily recovered.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Deleting a record that impacts other dependent records or workflows.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>Performing a destructive action that cannot be undone.</DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Content examples",
        content: (
          <DxcTable>
            <thead>
              <tr>
                <th>Use case</th>
                <th>Dialog title</th>
                <th>Confirmation message</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Single record</td>
                <td>Delete record?</td>
                <td>This record will be permanently deleted. This action cannot be undone.</td>
                <td>[Cancel] [Delete record]</td>
              </tr>
              <tr>
                <td>Multiple records</td>
                <td>Delete 5 records?</td>
                <td>The 5 selected records will be permanently deleted.</td>
                <td>[Cancel] [Delete 5 records]</td>
              </tr>
              <tr>
                <td>Dependent records</td>
                <td>Delete customer?</td>
                <td>
                  Deleting this customer will also delete their 12 associated orders. This action cannot be undone.
                </td>
                <td>[Cancel] [Delete customer and orders]</td>
              </tr>
              <tr>
                <td>Removing access</td>
                <td>Remove Ana García?</td>
                <td>Ana will lose access to this project immediately. Only an owner can invite her again.</td>
                <td>[Cancel] [Remove member]</td>
              </tr>
            </tbody>
          </DxcTable>
        ),
      },
    ],
  },
  {
    title: "Warning variant",
    content: (
      <>
        <DxcParagraph>
          The warning variant{" "}
          <strong>confirms an action that abandons work that was not saved, or that can be redone.</strong> It uses the
          warning semantic, which asks the user to pause without signalling a permanent loss.
        </DxcParagraph>
        <Figure caption="A warning confirmation for discarding unsaved changes.">
          <Image src={modalWarning} alt="Example of a modal warning variant" />
        </Figure>
      </>
    ),
    subSections: [
      {
        title: "When to use",
        content: (
          <DxcBulletedList>
            <DxcBulletedList.Item>Closing a form, modal or drawer that contains unsaved changes.</DxcBulletedList.Item>
            <DxcBulletedList.Item>Navigating away from a page with unsaved changes.</DxcBulletedList.Item>
            <DxcBulletedList.Item>Abandoning the creation of a new record.</DxcBulletedList.Item>
            <DxcBulletedList.Item>Abandoning a multi-step flow partway through.</DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Resetting settings to their defaults, or stopping a running process.
            </DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Content examples",
        content: (
          <DxcTable>
            <thead>
              <tr>
                <th>Use case</th>
                <th>Dialog title</th>
                <th>Confirmation message</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Editing an existing record</td>
                <td>Discard changes?</td>
                <td>Your unsaved changes will be lost.</td>
                <td>[Keep editing] [Discard changes]</td>
              </tr>
              <tr>
                <td>Creating a new record</td>
                <td>Discard new record?</td>
                <td>The information you entered will not be saved.</td>
                <td>[Keep editing] [Discard record]</td>
              </tr>
              <tr>
                <td>Navigating to another page</td>
                <td>Leave this page?</td>
                <td>You have unsaved changes that will be lost if you leave.</td>
                <td>[Stay on page] [Leave page]</td>
              </tr>
              <tr>
                <td>Multi-step form</td>
                <td>Discard progress?</td>
                <td>All unsaved information entered in this process will be lost.</td>
                <td>[Keep editing] [Discard progress]</td>
              </tr>
              <tr>
                <td>Bulk editing</td>
                <td>Discard all changes?</td>
                <td>Unsaved changes to the selected records will be lost.</td>
                <td>[Keep editing] [Discard all changes]</td>
              </tr>
            </tbody>
          </DxcTable>
        ),
      },
    ],
  },
  {
    title: "Designing with confirmation modals",
    subSections: [
      {
        title: "Layout and placement",
        content: (
          <>
            <DxcParagraph>
              The modal is centered over the page, above an overlay that blocks the content beneath it. Its contents
              stack in a fixed order: icon and title, description, then the actions aligned to the trailing edge, with
              the close action in the top trailing corner.
            </DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                <strong>Width</strong>is set by the description, not the screen. The modal stays narrow enough that the
                title and the primary action can be read together without moving the eye across the page.
              </DxcBulletedList.Item>
            </DxcBulletedList>
          </>
        ),
      },
      {
        title: "Behaviors",
        subSections: [
          {
            title: "Trigger",
            content: (
              <DxcParagraph>
                The modal opens only in direct response to the user’s action, such as clicking Delete or closing a form
                with changes. It never opens on its own, and it opens once per action: a modal confirming an action does
                not lead to a second modal confirming the confirmation.
              </DxcParagraph>
            ),
          },
          {
            title: "Confirming",
            content: (
              <>
                <DxcParagraph>
                  Activating the primary action performs the action. If the action completes immediately, the modal
                  closes and the result is reported where the user is, with a <Code>Toast</Code>.
                </DxcParagraph>
              </>
            ),
          },
          {
            title: "Dismissing",
            content: (
              <>
                <DxcBulletedList>
                  <DxcBulletedList.Item>
                    <strong>Secondary action:</strong> Closes the modal and leaves everything as it was.
                  </DxcBulletedList.Item>
                  <DxcBulletedList.Item>
                    <strong>Close icon:</strong> Does exactly the same as the secondary action.
                  </DxcBulletedList.Item>
                  <DxcBulletedList.Item>
                    <Code>Esc</Code>: Does exactly the same as the secondary action.
                  </DxcBulletedList.Item>
                  <DxcBulletedList.Item>
                    <strong>Click outside:</strong> Does exactly the same as the secondary action.
                  </DxcBulletedList.Item>
                </DxcBulletedList>
                <DxcParagraph>
                  No dismissal ever performs the action. Whatever way the user leaves the modal without choosing the
                  primary action, nothing has changed.
                </DxcParagraph>
              </>
            ),
          },
          {
            title: "Navigation with unsaved changes",
            content: (
              <DxcParagraph>
                When the warning variant is triggered by navigation, “Stay on page” keeps the user exactly where they
                were, with their changes and scroll position intact. “Leave page” continues the navigation the user
                started, to the destination they chose, rather than returning them to a default page.
              </DxcParagraph>
            ),
          },
        ],
      },
      {
        title: "States",
        subSections: [
          {
            title: "Loading",
            content: (
              <DxcParagraph>
                Until this is available, close the modal on confirmation and show a full-page <Code>Spinner</Code> over
                a dark overlay until the action finishes, then show the result.
              </DxcParagraph>
            ),
          },
          {
            title: "Error",
            content: (
              <DxcParagraph>
                Close the modal and show an <Code>Alert</Code> (error, inline) where the user is. The message explains
                what went wrong and how to proceed, with an action such as Retry where possible.
              </DxcParagraph>
            ),
          },
          {
            title: "Completion",
            content: (
              <DxcParagraph>
                On success, the modal closes and the result is confirmed with a <Code>Toast</Code> (success), for
                example “5 records deleted”.
              </DxcParagraph>
            ),
          },
        ],
      },
      {
        title: "Using components",
        content: (
          <>
            <DxcParagraph>
              The modal is built with{" "}
              <Code>
                <Link href="/components/alert" passHref legacyBehavior>
                  <DxcLink>Alert</DxcLink>
                </Link>
              </Code>{" "}
              in modal mode, with the error semantic for the destructive variant and the warning semantic for the
              warning variant. The alert provides the icon, title, description, primary action, secondary action, close
              action and overlay, so they are not composed by hand.
            </DxcParagraph>
            <DxcParagraph>
              The result is confirmed with{" "}
              <Code>
                <Link href="/components/toast" passHref legacyBehavior>
                  <DxcLink>Toast</DxcLink>
                </Link>
              </Code>
              , never a second modal.
            </DxcParagraph>
          </>
        ),
      },
    ],
  },
  {
    title: "Accessibility",
    subSections: [
      {
        title: "Focus",
        content: (
          <DxcBulletedList type="number">
            <DxcBulletedList.Item>
              Opening the modal moves focus to the secondary action, so an accidental Enter does not confirm the action.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Focus is trapped inside the modal while it is open. The content beneath is inert.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Closing the modal, by any route, returns focus to the control that opened it. If that control no longer
              exists because its object was deleted, focus moves to the nearest logical element, such as the next item
              in the list or the list heading.
            </DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Keyboard navigation",
        content: (
          <DxcBulletedList>
            <DxcBulletedList.Item>
              <Code>Tab</Code>: moves forward through the modal’s focusable elements, cycling within the modal
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <Code>Shift</Code> + <Code>Tab</Code>: moves backward through the modal’s focusable elements
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <Code>Enter</Code> or <Code>Space</Code>: activates the focused action
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <Code>Esc</Code>: closes the modal without performing the action, and returns focus to the trigger
            </DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Tab order",
        content: (
          <DxcBulletedList type="number">
            <DxcBulletedList.Item>Secondary action</DxcBulletedList.Item>
            <DxcBulletedList.Item>Primary action</DxcBulletedList.Item>
            <DxcBulletedList.Item>Close action</DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Screen reader and ARIA",
        content: (
          <>
            <DxcParagraph>
              The modal uses the <Code>alertdialog</Code> role, labelled by its title and described by its description,
              so both are read as soon as it opens. The variant is conveyed in text as well as colour, through the
              wording of the title and the icon’s text alternative, never by colour alone.
            </DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                On open: the title, then the description, for example “Delete 5 records? The 5 selected records will be
                permanently deleted. This action cannot be undone.”
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                On completion: the toast message, for example “5 records deleted.”
              </DxcBulletedList.Item>
            </DxcBulletedList>
            <DxcParagraph>
              Every action has an accessible name that matches its visible label. The close icon’s text alternative is
              “Close”.
            </DxcParagraph>
            <DxcParagraph>
              See WAI-ARIA Authoring Practices, Alert and Message Dialogs Pattern, and WCAG 2.2 success criteria 1.4.1
              Use of color, 2.4.3 Focus order and 3.3.4 Error prevention.
            </DxcParagraph>
          </>
        ),
      },
    ],
  },
  {
    title: "Related components and patterns",
    content: (
      <>
        <DxcParagraph>Components:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            <Link href="/components/container" passHref legacyBehavior>
              <DxcLink>Container</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/heading" passHref legacyBehavior>
              <DxcLink>Heading</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/paragraph" passHref legacyBehavior>
              <DxcLink>Paragraph</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/text-input" passHref legacyBehavior>
              <DxcLink>Text input</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/password-input" passHref legacyBehavior>
              <DxcLink>Password input</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/button" passHref legacyBehavior>
              <DxcLink>Button</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/checkbox" passHref legacyBehavior>
              <DxcLink>Checkbox</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/link" passHref legacyBehavior>
              <DxcLink>Link</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/spinner" passHref legacyBehavior>
              <DxcLink>Spinner</DxcLink>
            </Link>
          </DxcBulletedList.Item>
        </DxcBulletedList>

        <DxcParagraph>Patterns:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            <strong>Forgot password:</strong> Supports users who need to recover access to their accounts.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Form validation:</strong> Provides guidance and feedback when users submit incomplete or invalid
            information.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "Example",
    content: (
      <iframe
        src="https://codesandbox.io/p/sandbox/4kfjc6?view=split&hidenavigation=1&editorsize=0&fontsize=12" //codesandbox.io/p/sandbox/4kfjc6 //codesandbox.io/p/sandbox/4kfjc6
        style={{
          width: "100%",
          aspectRatio: "16/9",
          border: "0",
          borderRadius: "4px",
          overflow: "hidden",
          zoom: 0.5,
        }}
        title="Login pattern"
        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
      />
    ),
  },
];

const ModalsPatternPage = () => (
  <DxcFlex direction="column" gap="4rem">
    <PageHeading>
      <DxcFlex direction="column" gap="var(--spacing-gap-xl)">
        <DxcHeading level={1} text="Confirmation modals (Destructive & Warning Variants)" />
      </DxcFlex>
    </PageHeading>
    <QuickNavContainer sections={sections} startHeadingLevel={2} />
    <DocFooter githubLink="https://github.com/dxc-technology/halstack-react/blob/master/apps/website/screens/patterns/login/LoginPatternPage.tsx" />
  </DxcFlex>
);

export default ModalsPatternPage;
