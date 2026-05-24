const trackRecords: any[] = []

export default [
  {
    url: '/api/track/submit',
    method: 'post',
    timeout: 200,
    response: ({ body }) => {
      const { records } = body
      if (records && records.length) {
        trackRecords.push(...records)
        records.forEach((r: any) => {
          if (r.event) {
            console.log(
              `[Mock] Event Track: ${r.event}${r.name ? ` (${r.name})` : ''} | target=${r.target || '-'} | path=${r.path || '-'}`
            )
          } else {
            console.log(
              `[Mock] Page Track: ${r.path || r.fullPath} | title=${r.title || '-'} | duration=${r.duration || 0}ms`
            )
          }
        })
      }
      return { code: 200, message: 'success', data: null }
    },
  },
]
