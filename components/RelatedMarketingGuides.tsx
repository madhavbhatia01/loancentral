type Topic = "loancentral-app";

const sites = [["CredKuber","credkuber.com"],["IndLoans","indloans.com"],["LoanDuniya","loanduniya.net"],["LoanIndia","loanindia.net"],["PersonalInstant","personalinstant.loan"],["Shreeji Loans","shreejiloans.com"],["Shree Loans","shreeloans.com"]] as const;

export default function RelatedMarketingGuides() {
  return (
    <section aria-labelledby="related-loancentral-app-guides" className="mt-8 rounded-2xl border border-teal-200 bg-teal-50/50 p-5 sm:p-7">
      <h2 id="related-loancentral-app-guides" className="text-xl font-black text-slate-900">Related app guides across our sites</h2>
      <p className="mt-2 mb-4 leading-relaxed text-slate-600">Explore each site's LoanCentral App guide.</p>
      <ul className="grid list-none gap-2 p-0 sm:grid-cols-2">
        {sites.map(([name, domain]) => (
          <li key={domain}><a className="block h-full rounded-xl border border-slate-200 bg-white p-3 font-semibold leading-relaxed text-teal-800 underline hover:bg-teal-50" href={`https://${domain}/blog/loancentral-app/`}>LoanCentral App guide — {name}</a></li>
        ))}
      </ul>
    </section>
  );
}
