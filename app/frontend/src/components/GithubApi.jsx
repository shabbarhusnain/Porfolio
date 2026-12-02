import React, { useEffect, useState } from 'react';

function Github() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/shabbarhusnain/repos');
        if (!response.ok) {
          throw new Error('Failed to fetch repos');
        }
        const reposData = await response.json();
        const sortedRepos = reposData.sort(
  (a, b) => new Date(b.created_at) - new Date(a.created_at)
);
        setRepos(sortedRepos);
      } catch (error) {
        console.error('Error fetching repos:', error);
      }
    };

    fetchRepos();
  }, []);

  return (
<section className="bg-[#F7F6F2] text-[#1C1C1C] py-20 px-6 font-sans antialiased">
  <div className="max-w-6xl mx-auto">
    
    {/* Section Header */}
    <div className="mb-12">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 mb-3">
        OPEN SOURCE & CODE
      </p>
      <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-[#1C1C1C]">
        GitHub repositories.
      </h2>
      <p className="text-sm text-neutral-500 mt-3 max-w-xl">
        Recent projects, backend systems, and experiments synced directly from my GitHub profile.
      </p>
    </div>

    {/* Repositories Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {repos.map((repo) => {
        const formattedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric',
        });

        return (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-neutral-200/90 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:border-neutral-300 hover:shadow-sm"
          >
            <div>
              {/* Top Row: Repo Name & Subtle Badge */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-semibold text-base text-[#1C1C1C] group-hover:text-emerald-800 transition-colors line-clamp-1 break-all">
                  {repo.name}
                </h3>
                <span className="text-[11px] font-medium capitalize px-2.5 py-0.5 rounded-full bg-[#EEF3EF] text-[#3B5243] shrink-0">
                  {repo.visibility}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 mb-6">
                {repo.description || 'No description provided.'}
              </p><p className="text-sm text-neutral-500 hover:text-emerald-900 leading-relaxed line-clamp-2 mb-2">
                <a href={repo.homepage }>{repo.homepage || 'No demo url.'}</a>
              </p>
            </div>

            {/* Bottom Row: Tags on Left & Date on Right */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-neutral-100">
              <div className="flex flex-wrap items-center gap-2">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 bg-neutral-50 border border-neutral-200/80 px-2.5 py-1 rounded-md">
                    <span className="w-2 h-2 rounded-full bg-[#4A6B56]"></span>
                    {repo.language}
                  </span>
                )}
                <span className="text-xs text-neutral-500 bg-neutral-50 border border-neutral-200/80 px-2.5 py-1 rounded-md">
                  {repo.default_branch}
                </span>
              </div>

              <span className="text-xs text-neutral-400 shrink-0">
                {formattedDate}
              </span>
            </div>
          </a>
        );
      })}
    </div>

  </div>
</section>

  );
}

export default Github;
