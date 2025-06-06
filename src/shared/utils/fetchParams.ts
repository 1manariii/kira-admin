export const fetchParams = (data?: Record<any, any>) => {
	if (!data) return
	const result = Object.entries(data).reduce((acc, [key, item]) => {
		return { ...acc, [key]: Array.isArray(item) ? item.join(',') : item }
	}, {})

	return result
}
