import { useEffect, useState } from 'react';

export interface GitHubUserSummary {
  publicRepos: number;
  followers: number;
  following: number;
  bio: string | null;
  avatarUrl: string;
}

export interface GitHubRepoInfo {
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  htmlUrl: string;
}

interface GitHubState {
  user: GitHubUserSummary | null;
  repos: Record<string, GitHubRepoInfo>;
  loading: boolean;
  available: boolean;
}

export function useGitHubProfile(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    user: null,
    repos: {},
    loading: true,
    available: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok) {
          throw new Error('GitHub user response unavailable');
        }

        const userData = await userRes.json();
        const reposMap: Record<string, GitHubRepoInfo> = {};

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData)) {
            for (const repo of reposData) {
              if (repo && typeof repo.name === 'string') {
                reposMap[repo.name.toLowerCase()] = {
                  name: repo.name,
                  description: typeof repo.description === 'string' ? repo.description : null,
                  stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
                  forks: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
                  language: typeof repo.language === 'string' ? repo.language : null,
                  updatedAt: typeof repo.updated_at === 'string' ? repo.updated_at : '',
                  htmlUrl:
                    typeof repo.html_url === 'string'
                      ? repo.html_url
                      : `https://github.com/${username}/${repo.name}`,
                };
              }
            }
          }
        }

        setState({
          user: {
            publicRepos: typeof userData.public_repos === 'number' ? userData.public_repos : 0,
            followers: typeof userData.followers === 'number' ? userData.followers : 0,
            following: typeof userData.following === 'number' ? userData.following : 0,
            bio: typeof userData.bio === 'string' ? userData.bio : null,
            avatarUrl: typeof userData.avatar_url === 'string' ? userData.avatar_url : '',
          },
          repos: reposMap,
          loading: false,
          available: true,
        });
      } catch {
        if (!controller.signal.aborted) {
          setState({
            user: null,
            repos: {},
            loading: false,
            available: false,
          });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [username]);

  return state;
}
