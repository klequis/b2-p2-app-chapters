// @ts-nocheck

/*
url: /_server?id=src_client-api_handle-error_ts--throwActonTryCatchRethrow_action&name=/home/carl/P/book/samples/example-steps/solidstart-express/client/src/client-api/handle-error.ts?tsr-directive-use-server=
- /_server?
- id=src_client-api_handle-error_ts--throwActonTryCatchRethrow_action
- name=/home/carl/P/book/samples/example-steps/solidstart-express/client/src/client-api/handle-error.ts
- tsr-directive-use-server=
*/

function makeSolidUrl(urlString?: string): void {
  // Extract query string part after the ?
  console.log('makeSolidUrl|urlString:', urlString)
  const decodedUrl = decodeURIComponent(urlString)
  const a = decodedUrl.split('?')
  const isServer = a[0] === '/_server'
  const b = urlString
    ? {
        isServer,
        id: a[1].split('&')[0],
        name: a[1].split('&')[1],
        tsrDirectiveUseServer: a[1].split('&')[2],
      }
    : undefined
  console.group('url parts')
  console.table(b)
  console.groupEnd()
}

export function logSubmission(tag, sub) {
  console.group(tag)
  
    console.log('submission:', sub)
    console.log('sub.input:', sub.input)
    console.log('sub.input.length:', sub.input?.length)
    console.log('sub.input?.[0]:', sub.input?.[0])
    sub.input?.forEach((entry) => console.log('entry:', {entry, size: entry.size}))
    console.log('for .. entry.size:', '<not implemented>')
    console.log('getAll:', sub.input?.[0].getAll('name'))
    console.log('result:', sub.result)
    console.log('error:', sub.error)
    console.log('pending:', sub.pending)
    makeSolidUrl(sub.url)
  console.groupEnd()
}
