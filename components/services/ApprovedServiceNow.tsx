import { BrandLogo } from "@/components/ui/BrandLogo";
import "./approved-servicenow.css";

export default function ApprovedServiceNow() {
  return (
    <article className="fx-approved-servicenow">
    <section className="cover">
      <div className="wrap">
        <div className="crumb">
          <a href="/technology">
            Technology
          </a>
             /   Enterprise Platforms
        </div>
        <div className="covergrid">
          <div>
            <span className="tag">
              <BrandLogo label="ServiceNow" size={32} gap={8} badge/>FyerX Technology
            </span>
            <h1>
              ServiceNow consulting &amp; implementation services
            </h1>
            <p>
              Launch your service desk, connect operations to the CMDB, or extend ServiceNow to HR, customer support and field teams. FyerX designs, configures and supports the platform around the services your teams run.
            </p>
            <a className="btn" href="/contact?form=technology">
              Discuss your ServiceNow project ↗
            </a>
          </div>
          <figure>
            <img alt="Illustrated technology operations centre" src="/images/services/servicenow-operations.webp" />
            <figcaption>
              Enterprise platforms
              <b>
                ServiceNow
              </b>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section id="services" className="section">
      <div className="wrap">
        <span className="tag">
          Service directory
        </span>
        <h2>
          What do you need ServiceNow to do?
        </h2>
        <div className="directory">
          <a href="#advisory">
            Consulting
            <span>
              ↘
            </span>
          </a>
          <a href="#itsm">
            ITSM
            <span>
              ↘
            </span>
          </a>
          <a href="#itom">
            ITOM &amp; CMDB
            <span>
              ↘
            </span>
          </a>
          <a href="#hrsd">
            HRSD
            <span>
              ↘
            </span>
          </a>
          <a href="#csm">
            CSM
            <span>
              ↘
            </span>
          </a>
          <a href="#fsm">
            Field service
            <span>
              ↘
            </span>
          </a>
          <a href="#risk">
            Risk &amp; compliance
            <span>
              ↘
            </span>
          </a>
          <a href="#integrations">
            Integrations
            <span>
              ↘
            </span>
          </a>
          <a href="#ai">
            Now Assist
            <span>
              ↘
            </span>
          </a>
          <a href="#migration">
            Migration
            <span>
              ↘
            </span>
          </a>
          <a href="#support">
            Platform support
            <span>
              ↘
            </span>
          </a>
        </div>
      </div>
    </section>
    <section id="advisory" className="section paper">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              Strategy &amp; architecture
            </span>
            <h2>
              ServiceNow consulting and roadmaps
            </h2>
            <p className="intro">
              An instance can have hundreds of requested enhancements and little agreement on what to fund first. We work with your platform owner and business leads to turn that list into a release plan.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Assess the estate
              </h3>
              <p>
                Review licensed products, active workflows, custom scripts, integrations and ownership. Flag dependencies that could hold up a release.
              </p>
            </article>
            <article>
              <h3>
                Design the first release
              </h3>
              <p>
                Choose a process with an accountable owner and enough volume to measure. Define the scope, acceptance criteria and data you need before configuration starts.
              </p>
            </article>
            <article>
              <h3>
                Set governance
              </h3>
              <p>
                Agree who approves catalogue changes, when a customisation is justified and who owns the instance after go-live. You receive a prioritised backlog and architecture decisions your admins can maintain.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="itsm" className="section">
      <div className="wrap">
        <span className="tag">
          IT service management
        </span>
        <h2>
          ServiceNow ITSM implementation
        </h2>
        <p className="intro">
          We configure the service desk around the work analysts actually receive. A payroll outage, a laptop order and a planned network change each need different routing, escalation and closure rules.
        </p>
        <div className="steps">
          <article>
            <h3>
              Incident and problem management
            </h3>
            <p>
              Build assignment groups, priority rules and major-incident communications. Link recurring incidents to a problem record so a permanent fix stays visible after service is restored.
            </p>
          </article>
          <article>
            <h3>
              Request fulfilment and self-service
            </h3>
            <p>
              Turn common email requests into catalogue items with clear eligibility, approvals and fulfilment tasks. Give employees a portal where they can check progress without chasing an analyst.
            </p>
          </article>
          <article>
            <h3>
              Change enablement
            </h3>
            <p>
              Define standard, normal and emergency change paths. Capture the affected service, risk, test evidence and rollback owner. Give approvers enough context to make the release decision.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="itom" className="section dark">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              Technology operations
            </span>
            <h2>
              ServiceNow ITOM and CMDB services
            </h2>
            <p className="intro">
              A monitoring alert identifies a host. The person on call needs to know which business service depends on it. We scope discovery, service mapping and configuration management around that decision.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Discovery coverage
              </h3>
              <p>
                Identify environments and credential owners, plan discovery schedules and review gaps against a known inventory.
              </p>
            </article>
            <article>
              <h3>
                CMDB quality
              </h3>
              <p>
                Agree identification and reconciliation rules for incoming records. Give each critical class an owner and a way to investigate duplicates or stale data.
              </p>
            </article>
            <article>
              <h3>
                Service mapping
              </h3>
              <p>
                Start with one important application. Trace its dependencies with the application owner and validate that the map helps operations assess an outage or a proposed change.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="hrsd" className="section">
      <div className="wrap">
        <span className="tag">
          Employee workflows
        </span>
        <h2>
          HR Service Delivery implementation
        </h2>
        <p className="intro">
          We help HR move employee queries and lifecycle events out of shared inboxes. Start with services such as employment letters or onboarding, where employees need visibility and HR needs control over sensitive case information.
        </p>
        <div className="steps">
          <article>
            <h3>
              HR case management
            </h3>
            <p>
              Set up case categories, assignment rules, restricted access and knowledge articles. Define when a case can move between HR teams and which notes remain private.
            </p>
          </article>
          <article>
            <h3>
              Joiners and movers
            </h3>
            <p>
              Use the start date or transfer date to coordinate HR, IT and facilities tasks. Track late equipment or missing information against the employee’s first day.
            </p>
          </article>
          <article>
            <h3>
              Employee self-service
            </h3>
            <p>
              Organise services in language employees use. Test whether someone can find a policy, submit the right request and see who is handling it.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="csm" className="section paper">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              Customer operations
            </span>
            <h2>
              Customer Service Management
            </h2>
            <p className="intro">
              When a customer reports a fault, support needs a case history, an entitlement decision and someone accountable for the next update. We configure ServiceNow CSM around those handoffs.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Case intake
              </h3>
              <p>
                Capture the account, contact, product and reason for contact. Route by entitlement, queue and urgency.
              </p>
            </article>
            <article>
              <h3>
                Back-office resolution
              </h3>
              <p>
                Create linked tasks for operations or engineering while the case owner keeps the customer updated. Define what information the customer can see.
              </p>
            </article>
            <article>
              <h3>
                Service reviews
              </h3>
              <p>
                Track ageing cases, repeat contacts and cases waiting on internal teams. Review them with service owners to identify recurring causes.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="fsm" className="section">
      <div className="wrap">
        <span className="tag">
          On-site delivery
        </span>
        <h2>
          Field Service Management
        </h2>
        <p className="intro">
          We design the path from a customer case to a completed site visit. A dispatcher should know the location, skill requirement and parts dependency before offering an appointment.
        </p>
        <div className="steps">
          <article>
            <h3>
              Work orders
            </h3>
            <p>
              Translate an approved visit into tasks, instructions and evidence requirements. Carry the site and asset references through to the work order.
            </p>
          </article>
          <article>
            <h3>
              Dispatch
            </h3>
            <p>
              Define assignment criteria and the actions available when a technician is unavailable or a required part is delayed.
            </p>
          </article>
          <article>
            <h3>
              Field completion
            </h3>
            <p>
              Capture the work performed, outcome and follow-up. Return the visit result to the case owner so the customer receives a meaningful update.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="risk" className="section paper">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              Governance, risk &amp; compliance
            </span>
            <h2>
              Risk and control workflows
            </h2>
            <p className="intro">
              We configure ServiceNow workflows for control ownership, evidence collection and remediation. The starting point is a control your team already tests and a clear definition of acceptable evidence.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Controls and evidence
              </h3>
              <p>
                Map each control to its owner, evidence source and review schedule. Record what was reviewed and when.
              </p>
            </article>
            <article>
              <h3>
                Issues and remediation
              </h3>
              <p>
                Turn a failed control test into a tracked issue with a due date, action owner and independent closure review.
              </p>
            </article>
            <article>
              <h3>
                Management visibility
              </h3>
              <p>
                Report overdue evidence and open exceptions by business unit so leaders can see which decisions need attention.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="integrations" className="section dark">
      <div className="wrap">
        <span className="tag">
          Platform engineering
        </span>
        <h2>
          ServiceNow integrations and workflow development
        </h2>
        <p className="intro">
          We build flows and integrations around a written contract between systems. Before choosing Integration Hub, a spoke or a custom API, agree which system owns each record and how failures will be handled.
        </p>
        <div className="steps">
          <article>
            <h3>
              Connect
            </h3>
            <p>
              Map fields, identifiers, permissions and update direction. For an HR feed, confirm which system can change the start date after onboarding begins.
            </p>
          </article>
          <article>
            <h3>
              Orchestrate
            </h3>
            <p>
              Use Flow Designer or a scoped extension to coordinate triggers, approvals and downstream tasks. Keep reusable actions separate from department-specific rules.
            </p>
          </article>
          <article>
            <h3>
              Recover
            </h3>
            <p>
              Design retries and duplicate checks before launch. Give operations a visible exception queue and a runbook for partial failures.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="ai" className="section">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              Platform AI
            </span>
            <h2>
              Now Assist readiness and pilot delivery
            </h2>
            <p className="intro">
              Choose one task where a reviewer can judge the quality of a generated answer. A resolution summary is a useful starting point because the analyst has both the ticket history and the final outcome.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Prepare the content
              </h3>
              <p>
                Check knowledge quality, role permissions and product entitlements before enabling the use case.
              </p>
            </article>
            <article>
              <h3>
                Evaluate real work
              </h3>
              <p>
                Use representative tickets and have reviewers flag omissions, incorrect facts and sensitive content. Compare editing effort with the existing process.
              </p>
            </article>
            <article>
              <h3>
                Decide on rollout
              </h3>
              <p>
                Agree the review threshold and escalation path with the service owner. Expand only when the team can monitor quality after launch.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="migration" className="section paper">
      <div className="wrap">
        <span className="tag">
          Release engineering
        </span>
        <h2>
          Migrations, upgrades and quality assurance
        </h2>
        <p className="intro">
          Moving to ServiceNow or upgrading a live instance requires a decision about every open record, customisation and integration the service desk relies on.
        </p>
        <div className="steps">
          <article>
            <h3>
              Migration planning
            </h3>
            <p>
              Map legacy fields, attachments and ownership. Decide which closed records need searchable history and rehearse importing open work with the service desk.
            </p>
          </article>
          <article>
            <h3>
              Upgrade testing
            </h3>
            <p>
              Inventory custom rules and integrations, review skipped changes and regression-test the highest-volume services in a non-production instance.
            </p>
          </article>
          <article>
            <h3>
              Cutover
            </h3>
            <p>
              Reconcile record counts, check test tickets end to end and confirm rollback ownership. Publish a cutover plan with checkpoints and decision owners.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="support" className="section">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="tag">
              After go-live
            </span>
            <h2>
              ServiceNow administration and managed support
            </h2>
            <p className="intro">
              Agree a support scope that matches your release cadence, coverage needs and internal team. We help with platform administration, incident investigation and a manageable backlog of enhancements.
            </p>
          </div>
          <div className="list">
            <article>
              <h3>
                Maintain
              </h3>
              <p>
                Review failed integrations, stalled flows, group ownership and access requests. Document recurring fixes for your administrators.
              </p>
            </article>
            <article>
              <h3>
                Improve
              </h3>
              <p>
                Use queue data and agent feedback to select enhancements. Release small changes with a test record, acceptance owner and deployment notes.
              </p>
            </article>
            <article>
              <h3>
                Hand over
              </h3>
              <p>
                Keep a configuration register, integration inventory and operating runbook. Make coverage hours, escalation responsibilities and release windows explicit in the engagement.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section id="engagement" className="section paper">
      <div className="wrap">
        <span className="tag">
          Working with FyerX
        </span>
        <h2>
          Choose the engagement that fits your team
        </h2>
        <p className="intro">
          The starting point depends on who owns delivery and whether the instance is already live.
        </p>
        <div className="steps">
          <article>
            <h3>
              Consulting assessment
            </h3>
            <p>
              For platform owners deciding what to fund. Commission a current-state review, dependency map and costed scope once assumptions are agreed.
            </p>
          </article>
          <article>
            <h3>
              Implementation project
            </h3>
            <p>
              For a named business release. Define the modules, configuration, integrations, user acceptance tests and sign-off responsibilities in the statement of work.
            </p>
          </article>
          <article>
            <h3>
              Specialist capacity
            </h3>
            <p>
              For teams that own their roadmap and need delivery capacity. Scope the role by module and work product, from business analysis to development and administration.
            </p>
          </article>
        </div>
      </div>
    </section>
    <section id="measurement" className="section">
      <div className="wrap">
        <span className="tag">
          Operational scorecard
        </span>
        <h2>
          How to measure a ServiceNow rollout
        </h2>
        <p className="intro">
          Take a baseline before cutover and compare like-for-like queues after adoption. These measures give each owner a specific question to investigate.
        </p>
        <table>
          <thead>
            <tr>
              <th>
                Workstream
              </th>
              <th>
                Measure
              </th>
              <th>
                Question for the owner
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                ITSM
              </td>
              <td>
                Tickets reassigned before resolution
              </td>
              <td>
                Which categories send the most work to the wrong group?
              </td>
            </tr>
            <tr>
              <td>
                CMDB
              </td>
              <td>
                Critical services with validated owners
              </td>
              <td>
                Could the on-call team reach the right person during an outage?
              </td>
            </tr>
            <tr>
              <td>
                Customer service
              </td>
              <td>
                Reopened cases by closure reason
              </td>
              <td>
                Did the customer receive a resolution or just a status update?
              </td>
            </tr>
            <tr>
              <td>
                Field service
              </td>
              <td>
                Visits requiring a return trip
              </td>
              <td>
                Which visits lacked parts, instructions or the right skills?
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section className="section liner">
      <div className="wrap split">
        <div>
          <span className="tag">
            FyerX Talent · Microland
          </span>
          <h2>
            When the release scope grew, so did the team.
          </h2>
        </div>
        <div className="proof">
          <p>
            Microland’s programme needed people across ITSM, ITOM and administration. FyerX screened for hands-on platform experience and matched candidates to the next release milestone.
          </p>
          <div className="numbers">
            <div>
              <b>
                6
              </b>
              <small>
                specialists submitted
              </small>
            </div>
            <div>
              <b>
                3
              </b>
              <small>
                business days to first shortlist
              </small>
            </div>
          </div>
          <a href="/talent/case-studies/servicenow-implementation">
            Read the staffing case study ↗
          </a>
        </div>
      </div>
    </section>
    <section className="section paper" id="questions">
      <div className="wrap faq">
        <div>
          <span className="tag">
            Implementation FAQ
          </span>
          <h2>
            ServiceNow services FAQs
          </h2>
          <p>
            Scope, licensing, migrations and the work that continues after launch.
          </p>
        </div>
        <div>
          <details>
            <summary>
              Where should we start with ServiceNow implementation?
            </summary>
            <p>
              Pick one request that people can describe from memory. Bring a recent example, the approval policy and the name of the person who does the work. A useful first scope identifies the trigger, owner, completion evidence and one exception worth testing.
            </p>
          </details>
          <details>
            <summary>
              Can FyerX work with an existing ServiceNow instance?
            </summary>
            <p>
              Yes. Start with the active catalogue item, its flows and the groups that receive its tasks. Trace a completed request before changing anything. A duplicate notification may need a rule change, while repeated reassignment may call for a different ownership model.
            </p>
          </details>
          <details>
            <summary>
              What is the difference between ITSM and ITOM?
            </summary>
            <p>
              IT service management covers how people request help and how teams handle incidents, requests and changes. IT operations management deals with the infrastructure and service dependencies behind those requests. A service desk might use ITSM to manage an outage and ITOM data to understand which services it affects.
            </p>
          </details>
          <details>
            <summary>
              Do we need a complete CMDB before launching a service catalogue?
            </summary>
            <p>
              A simple request such as software access can start with reliable application ownership and an approval group. A change-impact workflow depends on trustworthy relationships between services and infrastructure. Set the data requirement for each use case before making the whole CMDB a launch dependency.
            </p>
          </details>
          <details>
            <summary>
              How do you scope integrations with HR or identity systems?
            </summary>
            <p>
              For each field, agree which system owns it, which identifier links the records and what happens when the destination is unavailable. For a joiner workflow, an employee ID and start date may come from HR while an identity system returns the provisioning result.
            </p>
          </details>
          <details>
            <summary>
              Can one implementation cover HRSD, CSM and ITSM?
            </summary>
            <p>
              Yes. Start with shared platform decisions such as identity, integrations and release governance, then design separate HR, customer and IT workflows. Each needs its own access model, service owner and acceptance tests. Sequence releases around those dependencies.
            </p>
          </details>
          <details>
            <summary>
              Can we migrate requests from email or an older service desk?
            </summary>
            <p>
              Yes, with an agreed cutover plan. Decide which open tickets need an active owner on day one and which historical records can remain available for reference. Test a trial migration for attachments, dates and ownership before moving the rest.
            </p>
          </details>
          <details>
            <summary>
              How do you estimate implementation cost and timeline?
            </summary>
            <p>
              The estimate depends on workflow count, approval exceptions, integrations, data quality and test environments. A catalogue item with one owner takes different work from onboarding across HR, identity and endpoint teams. Bring both your usual path and your hardest exception to the scoping discussion.
            </p>
          </details>
          <details>
            <summary>
              Which ServiceNow licences will we need?
            </summary>
            <p>
              That depends on the products and features in your agreement. Before scoping a build, have your platform owner confirm entitlements for the proposed modules, integrations and environments with your ServiceNow account team.
            </p>
          </details>
          <details>
            <summary>
              How should we test before going live?
            </summary>
            <p>
              Ask the people who actually approve and fulfil requests to run the normal path, a rejection and an integration failure. Check the requester’s status message in each case. Record who can pause the flow and how in-flight requests will be handled during rollback.
            </p>
          </details>
          <details>
            <summary>
              What should our administrators receive at handover?
            </summary>
            <p>
              Ask for the workflow map, group and integration owners, test evidence, outstanding exceptions and a short recovery runbook. Have an administrator use the runbook to recover a failed test request before signing off.
            </p>
          </details>
          <details>
            <summary>
              Can FyerX provide ServiceNow specialists for our own programme?
            </summary>
            <p>
              Yes. If your team owns delivery and needs extra capacity, FyerX Talent can support a specialist search. In the published Microland engagement, the roles spanned platform architecture, business analysis, development and administration.
            </p>
          </details>
        </div>
      </div>
    </section>
    <section id="contact" className="section end">
      <div className="wrap">
        <h2>
          What are you planning on ServiceNow?
        </h2>
        <p className="intro">
          Tell us which modules you use, what needs to change and whether you have a target release date. We can use that first discussion to define the work and the people it needs.
        </p>
        <a className="btn" href="/contact?form=technology">
          Talk to FyerX Technology ↗
        </a>
      </div>
    </section>
    </article>
  );
}
