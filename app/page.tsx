
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/clients.ts/clients";


export default function Home() {
  const [active, setActive] = useState("Overview");
const [contacts, setContacts] = useState<any[]>([]);
const [contactSearch, setContactSearch] = useState("");
const [selectedContact, setSelectedContact] = useState<any>(null);
const [selectedInteractions, setSelectedInteractions] = useState<any[]>([]);
const [loadingInteractions, setLoadingInteractions] = useState(false);
const [loading, setLoading] = useState(true);
const [segments, setSegments] = useState<any[]>([]);
const [totalContacts, setTotalContacts] = useState(0);
const [repeatContacts, setRepeatContacts] = useState(0);
const [activityCounts, setActivityCounts] = useState({
  active: 0,
  atRisk: 0,
  inactive: 0
});
const [audienceCounts, setAudienceCounts] = useState<any[]>([]);
const [qualityMetrics, setQualityMetrics] = useState({
  usableEmail: 0,
  consentAvailable: 0,
  pendingDuplicates: 0,
  unresolvedRows: 0,
  noInteraction: 0,
  noReachableChannel: 0,
  });
const [journeyMetrics, setJourneyMetrics] = useState({
  totalEntries: 0,
  eligibleContacts: 0,
  excludedContacts: 0,
  controlGroup: 0,
  emailChannel: 0,
  smsChannel: 0,
});
  const navigation = ["Overview", "Contacts", "Segments", "Activation", "Data Quality"];
useEffect(() => {
  async function loadInteractions() {
    if (!selectedContact) {
      setSelectedInteractions([]);
      return;
    }

    setLoadingInteractions(true);

    const { data, error } = await supabase
      .from("interaction")
      .select("*")
      .eq("contact_id", selectedContact.contact_id)
      .order("interaction_date", { ascending: false });

    if (error) {
      console.error("Error loading interactions:", error);
      setSelectedInteractions([]);
    } else {
      setSelectedInteractions(data || []);
    }

    setLoadingInteractions(false);
  }

  loadInteractions();
}, [selectedContact]);
useEffect(() => {
  async function loadData() {
    const { data: contactsData, error: contactsError } = await supabase
      .from("contact")
      .select("*")
      .order("created_at", { ascending: false });

    if (contactsError) {
      console.error("Error loading contacts:", contactsError);
    } else {
  const rows = contactsData || [];

  setContacts(rows);
  setTotalContacts(rows.length);

  setRepeatContacts(
    rows.filter(person => Number(person.frequency) > 1).length
  );

  setActivityCounts({
    active: rows.filter(person => Number(person.recency_days) <= 90).length,
    atRisk: rows.filter(person =>
      Number(person.recency_days) > 90 &&
      Number(person.recency_days) <= 180
    ).length,
    inactive: rows.filter(person => Number(person.recency_days) > 180).length
  });

  console.log("Contactos y métricas cargados:", rows.length);
}

    setLoading(false);

    const { data: segmentsData, error: segmentsError } = await supabase
      .from("segment")
      .select("*")
      .eq("is_active", true);

    if (segmentsError) {
      console.error("Error loading segments:", segmentsError);
    } else {
      setSegments(segmentsData || []);
      console.log("Segmentos cargados:", segmentsData?.length);
    }
    const { data: countsData, error: countsError } = await supabase
  .from("segment_audience_counts")
  .select("*");

if (countsError) {
  console.error("Error loading audience counts:", countsError);
} else {
  setAudienceCounts(countsData || []);
  console.log("Recuentos cargados:", countsData);
  console.log("PRUEBA: se ha ejecutado la consulta de recuentos");
}
    
    const { data: qualityData, error: qualityError } = await supabase
      .from("data_quality_metrics")
      .select("*")
      .single();

    if (qualityError) {
      console.error("Error loading quality metrics:", qualityError);
    } else if (qualityData) {
      setQualityMetrics({
        usableEmail: Number(qualityData.usable_email),
        consentAvailable: Number(qualityData.consent_available),
        pendingDuplicates: Number(qualityData.pending_duplicates),
        unresolvedRows: Number(qualityData.unresolved_source_rows),
        noInteraction: Number(qualityData.no_interaction_24_months),
        noReachableChannel: Number(qualityData.no_reachable_channel),
      });

      console.log("Data Quality cargada:", qualityData);
          }
         
const { data: journeyData, error: journeyError } = await supabase
  .from("journey_entries")
  .select("consent_eligible, control_group, channel");

if (journeyError) {
  console.error("Error loading journey metrics:", journeyError);
} else {
  const rows = journeyData || [];

  setJourneyMetrics({
    totalEntries: rows.length,
    eligibleContacts: rows.filter((row) => row.consent_eligible).length,
    excludedContacts: rows.filter((row) => !row.consent_eligible).length,
    controlGroup: rows.filter(
      (row) => row.consent_eligible && row.control_group
    ).length,
    emailChannel: rows.filter((row) => row.channel === "email").length,
    smsChannel: rows.filter((row) => row.channel === "sms").length,
  });

  console.log("Activation cargada:", rows.length);
}
 
    }

    loadData();
  }, []);
  return (
    <div className="min-h-screen bg-[#f5f6f8] text-slate-900 md:flex">
      <aside className="w-full border-r border-slate-200 bg-white p-6 md:min-h-screen md:w-64">
        <div className="mb-10">
          <div className="text-xl font-bold tracking-tight">PULSE<span className="text-emerald-600">.</span></div>
          <div className="mt-1 text-xs tracking-[0.2em] text-slate-400">PREMIUM CLUB CRM</div>
        </div>

        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</div>
        <nav className="flex flex-wrap gap-2 md:flex-col">
          {navigation.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                active === item
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-12 rounded-xl bg-slate-50 p-4">
          <div className="text-xs font-semibold text-slate-500">CRM STATUS</div>
          <div className="mt-2 flex items-center gap-2 text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-amber-400"></span>
            Demo environment
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">Connected to Supabase · 772 unified customer profiles</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-400">Pulse Premium Club / CRM</div>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{active}</h1>
            <p className="mt-2 text-sm text-slate-500">Customer intelligence and relationship management</p>
          </div>
          <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
            2026 · Workspace
          </div>
        </header>

        {active === "Overview" && (
          <>
          
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
               ["Total contacts", totalContacts.toLocaleString("es-ES"), "Unified profiles"],
["Active customers", activityCounts.active.toString(), "Activity in last 90 days"],
["Repeat interactions", repeatContacts.toString(), "More than one interaction"],
["Inactive customers", activityCounts.inactive.toString(), "No activity in over 180 days"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="text-sm text-slate-500">{label}</p>
                  <div className="mt-3 text-3xl font-bold">{value}</div>
                  <p className="mt-2 text-xs text-emerald-600">{note}</p>
                </div>
              ))}
            </section>

            <section className="mt-8 grid gap-6 xl:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-6 xl:col-span-2">
                <h2 className="text-lg font-semibold">Customer overview</h2>
                <p className="mt-1 text-sm text-slate-500">Customer activity distribution based on recent interactions</p>
                <div className="mt-7 space-y-5">
                  {[
                    ["Active (0-90 days)", activityCounts.active, ((activityCounts.active / totalContacts) * 100).toFixed(1)],
["At risk (91-180 days)", activityCounts.atRisk, ((activityCounts.atRisk / totalContacts) * 100).toFixed(1)],
["Inactive (over 180 days)", activityCounts.inactive, ((activityCounts.inactive / totalContacts) * 100).toFixed(1)],
["Repeat interactions", repeatContacts, ((repeatContacts / totalContacts) * 100).toFixed(1)],
                  ].map(([label, count, percent]) => (
                    <div key={label as string}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-slate-600">{label}</span>
                        <span className="font-medium">{count} · {percent}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-2 rounded-full bg-emerald-600" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-semibold">Data sources</h2>
                <p className="mt-1 text-sm text-slate-500">Three connected business sources</p>
                <div className="mt-6 space-y-4">
                  {[
                    ["Memberships", "400 records"],
                    ["Bookings", "300 records"],
                    ["Shop sales", "150 records"],
                  ].map(([name, count]) => (
                    <div key={name} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <span className="text-sm font-medium">{name}</span>
                      <span className="text-xs text-slate-500">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {active === "Contacts" && (
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold">Customer database</h2>
            <p className="mt-1 text-sm text-slate-500">Live database records · 772 unified customer profiles</p>
          {selectedContact && (
  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          Customer profile
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          {selectedContact.first_name} {selectedContact.last_name}
        </h2>
      </div>

      <button
        onClick={() => setSelectedContact(null)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
      >
        Close
      </button>
    </div>

    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[
        ["Email", selectedContact.email || "Not available"],
        ["Phone", selectedContact.phone || "Not available"],
        ["City", selectedContact.city || "Not available"],
        ["Lifecycle", selectedContact.lifecycle_state || "Unknown"],
        ["Shop sales", `€${Number(selectedContact.monetary_value || 0).toFixed(2)}`],
        ["Interactions", selectedContact.frequency ?? 0],
        ["Days since last activity", selectedContact.recency_days ?? "Not available"],
        ["Email consent", selectedContact.email_consent ? "Yes" : "No"],
        ["SMS consent", selectedContact.sms_consent ? "Yes" : "No"],
      ].map(([label, value]) => (
        <div key={label} className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 font-semibold text-slate-900">{value}</p>
        </div>
      ))}
    </div>
    <div className="mt-8 border-t border-slate-200 pt-6">
  <h3 className="text-lg font-semibold text-slate-900">
    Activity history
  </h3>
  <p className="mt-1 text-sm text-slate-500">
    Recent interactions recorded for this customer
  </p>

  {loadingInteractions ? (
    <p className="mt-4 text-sm text-slate-500">
      Loading activity...
    </p>
  ) : selectedInteractions.length === 0 ? (
    <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
      No activity records found for this customer.
    </p>
  ) : (
    <div className="mt-5 space-y-3">
      {selectedInteractions.map((interaction) => (
        <div
          key={interaction.interaction_id}
          className="flex flex-col gap-2 rounded-lg border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-semibold text-slate-900">
              {(interaction.interaction_type || "Interaction").replaceAll("_", " ")}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {interaction.description || "No description available"}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Source: {interaction.source_type || "Not specified"}
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {interaction.interaction_date
              ? new Date(interaction.interaction_date).toLocaleDateString("es-ES")
              : "Date unavailable"}
          </p>
        </div>
      ))}
    </div>
  )}
</div>
  </div>
)}  
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b text-xs uppercase text-slate-400">
              
  <tr>
    <th className="pb-3">Customer</th>
    <th className="pb-3">Email</th>
    <th className="pb-3">Lifecycle</th>
    <th className="pb-3">Shop value</th>
  </tr>
</thead>

<tbody>
  {loading ? (
    <tr>
      <td colSpan={4} className="py-6 text-center">
        Loading contacts...
      </td>
    </tr>
  ) : contacts.map((person) => (
    <tr
  key={person.contact_id}
 onClick={() => {
  console.log("Cliente seleccionado:", person);
  setSelectedContact(person);
}}
  className="border-b border-slate-100 cursor-pointer hover:bg-emerald-50 transition-colors"
>
      <td className="py-4 font-medium">
        {person.first_name} {person.last_name}
      </td>
      <td className="py-4 text-slate-500">
        {person.email || "No email"}
      </td>
      <td className="py-4">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
          {person.lifecycle_state || "Unknown"}
        </span>
      </td>
      <td className="py-4 font-medium">
        {Number(person.monetary_value || 0).toLocaleString("es-ES", {
          style: "currency",
          currency: "EUR"
        })}
      </td>
    </tr>
  ))}
</tbody>

              </table>
            </div>
           
          </section>
        )}

        
{active === "Segments" && (
  <section className="grid gap-4 md:grid-cols-2">
    {segments.map((segment) => {
      const count =
  audienceCounts.find(
    (item) => item.segment_name === segment.segment_name
  )?.contact_count ?? 0;

      return (
        <div
          key={segment.segment_id}
          className="rounded-xl border border-slate-200 bg-white p-6"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Live segment
          </span>

          <h2 className="mt-3 text-lg font-semibold">
            {segment.segment_name}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {segment.description}
          </p>

          <div className="mt-5 text-3xl font-bold">
            {count}
          </div>

          <p className="mt-1 text-xs text-slate-500">
            Eligible contacts · Consent required
          </p>
        </div>
      );
    })}
  </section>
)}

{active === "Activation" && (
  <section className="space-y-6">
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
        Customer journey
      </span>
      <h2 className="mt-2 text-2xl font-bold">
        First Membership Welcome Journey
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        A welcome campaign triggered when a customer registers their first
        membership. The objective is to encourage early engagement and a
        second booking.
      </p>
    </div>

    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {(
  [
    ["Journey entries", journeyMetrics.totalEntries],
    ["Eligible contacts", journeyMetrics.eligibleContacts],
    ["Excluded contacts", journeyMetrics.excludedContacts],
    ["Control group", journeyMetrics.controlGroup],
    ["Activation group", journeyMetrics.eligibleContacts - journeyMetrics.controlGroup],
  ] as [string, number][]
).map(([label, value]) => (
  <div key={label} className="rounded-xl border border-slate-200 bg-white p-6">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-3 text-3xl font-bold">{value}</p>
  </div>
))}
    </section>

    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Activation channels</h3>
        <div className="mt-5 space-y-4">
          <div className="flex justify-between">
            <span className="text-slate-500">Email</span>
            <strong>{journeyMetrics.emailChannel}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">SMS</span>
            <strong>{journeyMetrics.smsChannel}</strong>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Journey logic</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li>• Trigger: First membership registration.</li>
          <li>• Entry: Customer has a first membership record.</li>
          <li>• Exclusion: No valid consent or reachable channel.</li>
          <li>• Control group: 10% of eligible contacts, approximately.</li>
          <li>• Success metric: Second booking and customer engagement.</li>
        </ul>
      </div>
    </div>

    <p className="text-xs text-slate-400">
      Historical journey simulation. No marketing messages have been sent.
    </p>
  </section>
)}

        {active === "Data Quality" && (
          <>

              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
  {[
    ["Usable email", qualityMetrics.usableEmail],
    ["Contacts with consent", qualityMetrics.consentAvailable],
    ["Duplicates pending review", qualityMetrics.pendingDuplicates],
    ["Unresolved source rows", qualityMetrics.unresolvedRows],
    ["No interaction in 24 months", qualityMetrics.noInteraction],
    ["No reachable channel", qualityMetrics.noReachableChannel],
  ].map(([label, value]) => (
    <div key={label} className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-3 text-3xl font-bold">{value}</div>
      <p className="mt-2 text-xs text-slate-400">
        Live database calculation
      </p>
    </div>
  ))}
</section>
          </>
        )}
      </main>
    </div>
  );
}
