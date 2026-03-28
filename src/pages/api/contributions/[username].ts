import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
	const { username } = params;

	// Validate username parameter
	if (!username || typeof username !== 'string' || username.trim() === '') {
		return new Response(
			JSON.stringify({ error: 'Username parameter is required' }),
			{
				status: 400,
				headers: {
					'Content-Type': 'application/json',
					'Access-Control-Allow-Origin': '*',
				},
			}
		);
	}

	try {
		// Fetch contribution data from GitHub
		const response = await fetch(`https://github.com/${username}.contribs`);

		// Handle GitHub API responses
		if (!response.ok) {
			if (response.status === 404) {
				return new Response(
					JSON.stringify({
						error: `User '${username}' not found on GitHub`,
					}),
					{
						status: 404,
						headers: {
							'Content-Type': 'application/json',
							'Access-Control-Allow-Origin': '*',
						},
					}
				);
			}

			// Handle rate limiting
			if (response.status === 429) {
				return new Response(
					JSON.stringify({
						error: 'GitHub API rate limit exceeded. Please try again later.',
					}),
					{
						status: 429,
						headers: {
							'Content-Type': 'application/json',
							'Access-Control-Allow-Origin': '*',
						},
					}
				);
			}

			// Handle other GitHub errors
			return new Response(
				JSON.stringify({
					error: `GitHub API error: ${response.statusText}`,
				}),
				{
					status: response.status,
					headers: {
						'Content-Type': 'application/json',
						'Access-Control-Allow-Origin': '*',
					},
				}
			);
		}

		// Parse and return contribution data
		const data = await response.json();
		return new Response(JSON.stringify(data), {
			status: 200,
			headers: {
				'Content-Type': 'application/json',
				'Access-Control-Allow-Origin': '*',
			},
		});
	} catch (error) {
		// Handle network errors and other exceptions
		const errorMessage =
			error instanceof Error ? error.message : 'Unknown error occurred';
		return new Response(
			JSON.stringify({
				error: `Failed to fetch contribution data: ${errorMessage}`,
			}),
			{
				status: 500,
				headers: {
					'Content-Type': 'application/json',
					'Access-Control-Allow-Origin': '*',
				},
			}
		);
	}
};
