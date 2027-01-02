// BlindIDF round 10. Four independent outputs share the same frozen TM-BSN student.
window.phaseFusion = (() => {
  const revision = 'efde5a84e3ffa70258d4a1f460c581e2cc94d4ee';
  function checkpoint(file,blob,size,sha) {
    const path='ckpt/'+file;
    const sources=[
      'https://cdn.jsdelivr.net/gh/parkjun210/TM-BSN@'+revision+'/'+path,
      'https://api.github.com/repos/parkjun210/TM-BSN/git/blobs/'+blob,
      'https://fastly.jsdelivr.net/gh/parkjun210/TM-BSN@'+revision+'/'+path,
      'https://raw.githubusercontent.com/parkjun210/TM-BSN/'+revision+'/'+path
    ];
    return {file,size,sha,sources};
  }
  const spec = JSON.parse(atob('eyJzcGFucyI6W1s4MjI0LDQ5MjgsNTE4NF0sWzEzNDM0LDEwMTc2LDE5Ml0sWzEzNjYyLDE1ODkzNzYsODI5NDRdLFs5NjYzMiwzODMyMTI4LDE5Ml0sWzk2ODYwLDM4NDMwNzIsODI5NDRdLFsxNzk4MzAsMzkyNjA4MCwxOTJdLFsxODAwNTgsMzkyNjMzNiw4Mjk0NF0sWzI2MzAyOCw0MDA5MzQ0LDE5Ml0sWzI2MzI1Niw0MDA5NjAwLDgyOTQ0XSxbMzQ2MjI2LDQwOTI2MDgsMTkyXSxbMzQ2NDU0LDEwNDk2LDgyOTQ0XSxbNDI5NDI0LDkzNTY4LDE5Ml0sWzQyOTY1NCw5Mzg4OCwzMzE3NzZdLFs3NjE0NTgsNDI1NzkyLDM4NF0sWzc2MTg4MCw0MjYzMDQsMzMxNzc2XSxbMTA5MzY4NCw3NTgyMDgsMzg0XSxbMTA5NDEwNyw3NTg3MjAsNDk3NjY0XSxbMTU5MTc5OSwxMjU2NTEyLDM4NF0sWzE1OTIyMjEsMTI1NzAyNCwzMzE3NzZdLFsxOTI0MDI1LDE1ODg5MjgsMzg0XSxbMTkyNDQ0OCwxNjcyNDQ4LDQ5NzY2NF0sWzI0MjIxNDAsMjE3MDI0MCwzODRdLFsyNDIyNTYyLDIxNzA3NTIsMzMxNzc2XSxbMjc1NDM2NiwyNTAyNjU2LDM4NF0sWzI3NTQ3ODksMjUwMzE2OCw0OTc2NjRdLFszMjUyNDgxLDMwMDA5NjAsMzg0XSxbMzI1MjkwMywzMDAxNDcyLDMzMTc3Nl0sWzM1ODQ3MDcsMzMzMzM3NiwzODRdLFszNTg1MTMwLDMzMzM4ODgsNDk3NjY0XSxbNDA4MjgyMiwzODMxNjgwLDM4NF0sWzQwODMyMzcsMzgzMjQ0OCwxMDM2OF0sWzQwOTM2MjYsMzg0Mjk0NCwxMl1dLCJncmFwaCI6IkNBZ1NCM0I1ZEc5eVkyZ2FCVEl1T0M0d092YnQrUUVLdUFFS0JXbHRZV2RsQ2hCbGJtTXhMbU52Ym5ZdWQyVnBaMmgwQ2c1bGJtTXhMbU52Ym5ZdVltbGhjeElZTDJWdVl6RXZZMjl1ZGk5RGIyNTJYMjkxZEhCMWRGOHdHZzh2Wlc1ak1TOWpiMjUyTDBOdmJuWWlCRU52Ym5ZcUVnb0paR2xzWVhScGIyNXpRQUZBQWFBQkJ5b01DZ1ZuY205MWNCZ0JvQUVDS2hVS0RHdGxjbTVsYkY5emFHRndaVUFEUUFPZ0FRY3FFUW9FY0dGa2MwQUJRQUZBQVVBQm9BRUhLaEFLQjNOMGNtbGtaWE5BQVVBQm9BRUhDbXNLR0M5bGJtTXhMMk52Ym5ZdlEyOXVkbDl2ZFhSd2RYUmZNQklkTDJWdVl6RXZjbVZzZFM5TVpXRnJlVkpsYkhWZmIzVjBjSFYwWHpBYUZDOWxibU14TDNKbGJIVXZUR1ZoYTNsU1pXeDFJZ2xNWldGcmVWSmxiSFVxRHdvRllXeHdhR0VWemN6TVBhQUJBUXF4QVFvZEwyVnVZekV2Y21Wc2RTOU1aV0ZyZVZKbGJIVmZiM1YwY0hWMFh6QVNGaTl3YjI5c0wwMWhlRkJ2YjJ4ZmIzVjBjSFYwWHpBYURTOXdiMjlzTDAxaGVGQnZiMndpQjAxaGVGQnZiMndxRUFvSlkyVnBiRjl0YjJSbEdBQ2dBUUlxRWdvSlpHbHNZWFJwYjI1elFBRkFBYUFCQnlvVkNneHJaWEp1Wld4ZmMyaGhjR1ZBQWtBQ29BRUhLaEVLQkhCaFpITkFBRUFBUUFCQUFLQUJCeW9RQ2dkemRISnBaR1Z6UUFKQUFxQUJCd3JKQVFvV0wzQnZiMnd2VFdGNFVHOXZiRjl2ZFhSd2RYUmZNQW9RWlc1ak1pNWpiMjUyTG5kbGFXZG9kQW9PWlc1ak1pNWpiMjUyTG1KcFlYTVNHQzlsYm1NeUwyTnZibll2UTI5dWRsOXZkWFJ3ZFhSZk1Cb1BMMlZ1WXpJdlkyOXVkaTlEYjI1MklnUkRiMjUyS2hJS0NXUnBiR0YwYVc5dWMwQUJRQUdnQVFjcURBb0ZaM0p2ZFhBWUFhQUJBaW9WQ2d4clpYSnVaV3hmYzJoaGNHVkFBMEFEb0FFSEtoRUtCSEJoWkhOQUFVQUJRQUZBQWFBQkJ5b1FDZ2R6ZEhKcFpHVnpRQUZBQWFBQkJ3cHJDaGd2Wlc1ak1pOWpiMjUyTDBOdmJuWmZiM1YwY0hWMFh6QVNIUzlsYm1NeUwzSmxiSFV2VEdWaGEzbFNaV3gxWDI5MWRIQjFkRjh3R2hRdlpXNWpNaTl5Wld4MUwweGxZV3Q1VW1Wc2RTSUpUR1ZoYTNsU1pXeDFLZzhLQldGc2NHaGhGYzNNekQyZ0FRRUt0UUVLSFM5bGJtTXlMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0VoZ3ZjRzl2YkY4eEwwMWhlRkJ2YjJ4ZmIzVjBjSFYwWHpBYUR5OXdiMjlzWHpFdlRXRjRVRzl2YkNJSFRXRjRVRzl2YkNvUUNnbGpaV2xzWDIxdlpHVVlBS0FCQWlvU0NnbGthV3hoZEdsdmJuTkFBVUFCb0FFSEtoVUtER3RsY201bGJGOXphR0Z3WlVBQ1FBS2dBUWNxRVFvRWNHRmtjMEFBUUFCQUFFQUFvQUVIS2hBS0IzTjBjbWxrWlhOQUFrQUNvQUVIQ3NzQkNoZ3ZjRzl2YkY4eEwwMWhlRkJ2YjJ4ZmIzVjBjSFYwWHpBS0VHVnVZek11WTI5dWRpNTNaV2xuYUhRS0RtVnVZek11WTI5dWRpNWlhV0Z6RWhndlpXNWpNeTlqYjI1MkwwTnZiblpmYjNWMGNIVjBYekFhRHk5bGJtTXpMMk52Ym5ZdlEyOXVkaUlFUTI5dWRpb1NDZ2xrYVd4aGRHbHZibk5BQVVBQm9BRUhLZ3dLQldkeWIzVndHQUdnQVFJcUZRb01hMlZ5Ym1Wc1gzTm9ZWEJsUUFOQUE2QUJCeW9SQ2dSd1lXUnpRQUZBQVVBQlFBR2dBUWNxRUFvSGMzUnlhV1JsYzBBQlFBR2dBUWNLYXdvWUwyVnVZek12WTI5dWRpOURiMjUyWDI5MWRIQjFkRjh3RWgwdlpXNWpNeTl5Wld4MUwweGxZV3Q1VW1Wc2RWOXZkWFJ3ZFhSZk1Cb1VMMlZ1WXpNdmNtVnNkUzlNWldGcmVWSmxiSFVpQ1V4bFlXdDVVbVZzZFNvUENnVmhiSEJvWVJYTnpNdzlvQUVCQ3JVQkNoMHZaVzVqTXk5eVpXeDFMMHhsWVd0NVVtVnNkVjl2ZFhSd2RYUmZNQklZTDNCdmIyeGZNaTlOWVhoUWIyOXNYMjkxZEhCMWRGOHdHZzh2Y0c5dmJGOHlMMDFoZUZCdmIyd2lCMDFoZUZCdmIyd3FFQW9KWTJWcGJGOXRiMlJsR0FDZ0FRSXFFZ29KWkdsc1lYUnBiMjV6UUFGQUFhQUJCeW9WQ2d4clpYSnVaV3hmYzJoaGNHVkFBa0FDb0FFSEtoRUtCSEJoWkhOQUFFQUFRQUJBQUtBQkJ5b1FDZ2R6ZEhKcFpHVnpRQUpBQXFBQkJ3ckxBUW9ZTDNCdmIyeGZNaTlOWVhoUWIyOXNYMjkxZEhCMWRGOHdDaEJsYm1NMExtTnZibll1ZDJWcFoyaDBDZzVsYm1NMExtTnZibll1WW1saGN4SVlMMlZ1WXpRdlkyOXVkaTlEYjI1MlgyOTFkSEIxZEY4d0dnOHZaVzVqTkM5amIyNTJMME52Ym5ZaUJFTnZibllxRWdvSlpHbHNZWFJwYjI1elFBRkFBYUFCQnlvTUNnVm5jbTkxY0JnQm9BRUNLaFVLREd0bGNtNWxiRjl6YUdGd1pVQURRQU9nQVFjcUVRb0VjR0ZrYzBBQlFBRkFBVUFCb0FFSEtoQUtCM04wY21sa1pYTkFBVUFCb0FFSENtc0tHQzlsYm1NMEwyTnZibll2UTI5dWRsOXZkWFJ3ZFhSZk1CSWRMMlZ1WXpRdmNtVnNkUzlNWldGcmVWSmxiSFZmYjNWMGNIVjBYekFhRkM5bGJtTTBMM0psYkhVdlRHVmhhM2xTWld4MUlnbE1aV0ZyZVZKbGJIVXFEd29GWVd4d2FHRVZ6Y3pNUGFBQkFRcTFBUW9kTDJWdVl6UXZjbVZzZFM5TVpXRnJlVkpsYkhWZmIzVjBjSFYwWHpBU0dDOXdiMjlzWHpNdlRXRjRVRzl2YkY5dmRYUndkWFJmTUJvUEwzQnZiMnhmTXk5TllYaFFiMjlzSWdkTllYaFFiMjlzS2hBS0NXTmxhV3hmYlc5a1pSZ0FvQUVDS2hJS0NXUnBiR0YwYVc5dWMwQUJRQUdnQVFjcUZRb01hMlZ5Ym1Wc1gzTm9ZWEJsUUFKQUFxQUJCeW9SQ2dSd1lXUnpRQUJBQUVBQVFBQ2dBUWNxRUFvSGMzUnlhV1JsYzBBQ1FBS2dBUWNLeXdFS0dDOXdiMjlzWHpNdlRXRjRVRzl2YkY5dmRYUndkWFJmTUFvUVpXNWpOUzVqYjI1MkxuZGxhV2RvZEFvT1pXNWpOUzVqYjI1MkxtSnBZWE1TR0M5bGJtTTFMMk52Ym5ZdlEyOXVkbDl2ZFhSd2RYUmZNQm9QTDJWdVl6VXZZMjl1ZGk5RGIyNTJJZ1JEYjI1MktoSUtDV1JwYkdGMGFXOXVjMEFCUUFHZ0FRY3FEQW9GWjNKdmRYQVlBYUFCQWlvVkNneHJaWEp1Wld4ZmMyaGhjR1ZBQTBBRG9BRUhLaEVLQkhCaFpITkFBVUFCUUFGQUFhQUJCeW9RQ2dkemRISnBaR1Z6UUFGQUFhQUJCd3ByQ2hndlpXNWpOUzlqYjI1MkwwTnZiblpmYjNWMGNIVjBYekFTSFM5bGJtTTFMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0doUXZaVzVqTlM5eVpXeDFMMHhsWVd0NVVtVnNkU0lKVEdWaGEzbFNaV3gxS2c4S0JXRnNjR2hoRmMzTXpEMmdBUUVLdFFFS0hTOWxibU0xTDNKbGJIVXZUR1ZoYTNsU1pXeDFYMjkxZEhCMWRGOHdFaGd2Y0c5dmJGODBMMDFoZUZCdmIyeGZiM1YwY0hWMFh6QWFEeTl3YjI5c1h6UXZUV0Y0VUc5dmJDSUhUV0Y0VUc5dmJDb1FDZ2xqWldsc1gyMXZaR1VZQUtBQkFpb1NDZ2xrYVd4aGRHbHZibk5BQVVBQm9BRUhLaFVLREd0bGNtNWxiRjl6YUdGd1pVQUNRQUtnQVFjcUVRb0VjR0ZrYzBBQVFBQkFBRUFBb0FFSEtoQUtCM04wY21sa1pYTkFBa0FDb0FFSENzc0JDaGd2Y0c5dmJGODBMMDFoZUZCdmIyeGZiM1YwY0hWMFh6QUtFR1Z1WXpZdVkyOXVkaTUzWldsbmFIUUtEbVZ1WXpZdVkyOXVkaTVpYVdGekVoZ3ZaVzVqTmk5amIyNTJMME52Ym5aZmIzVjBjSFYwWHpBYUR5OWxibU0yTDJOdmJuWXZRMjl1ZGlJRVEyOXVkaW9TQ2dsa2FXeGhkR2x2Ym5OQUFVQUJvQUVIS2d3S0JXZHliM1Z3R0FHZ0FRSXFGUW9NYTJWeWJtVnNYM05vWVhCbFFBTkFBNkFCQnlvUkNnUndZV1J6UUFGQUFVQUJRQUdnQVFjcUVBb0hjM1J5YVdSbGMwQUJRQUdnQVFjS2F3b1lMMlZ1WXpZdlkyOXVkaTlEYjI1MlgyOTFkSEIxZEY4d0VoMHZaVzVqTmk5eVpXeDFMMHhsWVd0NVVtVnNkVjl2ZFhSd2RYUmZNQm9VTDJWdVl6WXZjbVZzZFM5TVpXRnJlVkpsYkhVaUNVeGxZV3Q1VW1Wc2RTb1BDZ1ZoYkhCb1lSWE56TXc5b0FFQkNsc1NHUzkxYm5CdmIyd3ZRMjl1YzNSaGJuUmZiM1YwY0hWMFh6QWFFQzkxYm5CdmIyd3ZRMjl1YzNSaGJuUWlDRU52Ym5OMFlXNTBLaUlLQlhaaGJIVmxLaFlJQkJBQlNoQUFBSUEvQUFDQVB3QUFBRUFBQUFCQW9BRUVDdVVCQ2gwdlpXNWpOaTl5Wld4MUwweGxZV3Q1VW1Wc2RWOXZkWFJ3ZFhSZk1Bb0FDaGt2ZFc1d2IyOXNMME52Ym5OMFlXNTBYMjkxZEhCMWRGOHdFaGN2ZFc1d2IyOXNMMUpsYzJsNlpWOXZkWFJ3ZFhSZk1Cb09MM1Z1Y0c5dmJDOVNaWE5wZW1VaUJsSmxjMmw2WlNvdkNoNWpiMjl5WkdsdVlYUmxYM1J5WVc1elptOXliV0YwYVc5dVgyMXZaR1VpQ21GemVXMXRaWFJ5YVdPZ0FRTXFGd29OWTNWaWFXTmZZMjlsWm1aZllSVUFBRUMvb0FFQktoSUtCRzF2WkdVaUIyNWxZWEpsYzNTZ0FRTXFHQW9NYm1WaGNtVnpkRjl0YjJSbElnVm1iRzl2Y3FBQkF3cG9DaGN2ZFc1d2IyOXNMMUpsYzJsNlpWOXZkWFJ3ZFhSZk1Bb2RMMlZ1WXpVdmNtVnNkUzlNWldGcmVWSmxiSFZmYjNWMGNIVjBYekFTRUM5RGIyNWpZWFJmYjNWMGNIVjBYekFhQnk5RGIyNWpZWFFpQmtOdmJtTmhkQ29MQ2dSaGVHbHpHQUdnQVFJS3l3RUtFQzlEYjI1allYUmZiM1YwY0hWMFh6QUtFbVJsWXpWZk1pNWpiMjUyTG5kbGFXZG9kQW9RWkdWak5WOHlMbU52Ym5ZdVltbGhjeElhTDJSbFl6VmZNaTlqYjI1MkwwTnZiblpmYjNWMGNIVjBYekFhRVM5a1pXTTFYekl2WTI5dWRpOURiMjUySWdSRGIyNTJLaElLQ1dScGJHRjBhVzl1YzBBQlFBR2dBUWNxREFvRlozSnZkWEFZQWFBQkFpb1ZDZ3hyWlhKdVpXeGZjMmhoY0dWQUEwQURvQUVIS2hFS0JIQmhaSE5BQVVBQlFBRkFBYUFCQnlvUUNnZHpkSEpwWkdWelFBRkFBYUFCQndweENob3ZaR1ZqTlY4eUwyTnZibll2UTI5dWRsOXZkWFJ3ZFhSZk1CSWZMMlJsWXpWZk1pOXlaV3gxTDB4bFlXdDVVbVZzZFY5dmRYUndkWFJmTUJvV0wyUmxZelZmTWk5eVpXeDFMMHhsWVd0NVVtVnNkU0lKVEdWaGEzbFNaV3gxS2c4S0JXRnNjR2hoRmMzTXpEMmdBUUVLMmdFS0h5OWtaV00xWHpJdmNtVnNkUzlNWldGcmVWSmxiSFZmYjNWMGNIVjBYekFLRW1SbFl6VmZNUzVqYjI1MkxuZGxhV2RvZEFvUVpHVmpOVjh4TG1OdmJuWXVZbWxoY3hJYUwyUmxZelZmTVM5amIyNTJMME52Ym5aZmIzVjBjSFYwWHpBYUVTOWtaV00xWHpFdlkyOXVkaTlEYjI1MklnUkRiMjUyS2hJS0NXUnBiR0YwYVc5dWMwQUJRQUdnQVFjcURBb0ZaM0p2ZFhBWUFhQUJBaW9WQ2d4clpYSnVaV3hmYzJoaGNHVkFBMEFEb0FFSEtoRUtCSEJoWkhOQUFVQUJRQUZBQWFBQkJ5b1FDZ2R6ZEhKcFpHVnpRQUZBQWFBQkJ3cHhDaG92WkdWak5WOHhMMk52Ym5ZdlEyOXVkbDl2ZFhSd2RYUmZNQklmTDJSbFl6VmZNUzl5Wld4MUwweGxZV3Q1VW1Wc2RWOXZkWFJ3ZFhSZk1Cb1dMMlJsWXpWZk1TOXlaV3gxTDB4bFlXdDVVbVZzZFNJSlRHVmhhM2xTWld4MUtnOEtCV0ZzY0doaEZjM016RDJnQVFFS1h4SWJMM1Z1Y0c5dmJGOHhMME52Ym5OMFlXNTBYMjkxZEhCMWRGOHdHaEl2ZFc1d2IyOXNYekV2UTI5dWMzUmhiblFpQ0VOdmJuTjBZVzUwS2lJS0JYWmhiSFZsS2hZSUJCQUJTaEFBQUlBL0FBQ0FQd0FBQUVBQUFBQkFvQUVFQ3UwQkNoOHZaR1ZqTlY4eEwzSmxiSFV2VEdWaGEzbFNaV3gxWDI5MWRIQjFkRjh3Q2dBS0d5OTFibkJ2YjJ4Zk1TOURiMjV6ZEdGdWRGOXZkWFJ3ZFhSZk1CSVpMM1Z1Y0c5dmJGOHhMMUpsYzJsNlpWOXZkWFJ3ZFhSZk1Cb1FMM1Z1Y0c5dmJGOHhMMUpsYzJsNlpTSUdVbVZ6YVhwbEtpOEtIbU52YjNKa2FXNWhkR1ZmZEhKaGJuTm1iM0p0WVhScGIyNWZiVzlrWlNJS1lYTjViVzFsZEhKcFk2QUJBeW9YQ2cxamRXSnBZMTlqYjJWbVpsOWhGUUFBUUwrZ0FRRXFFZ29FYlc5a1pTSUhibVZoY21WemRLQUJBeW9ZQ2d4dVpXRnlaWE4wWDIxdlpHVWlCV1pzYjI5eW9BRURDbTRLR1M5MWJuQnZiMnhmTVM5U1pYTnBlbVZmYjNWMGNIVjBYekFLSFM5bGJtTTBMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0VoSXZRMjl1WTJGMFh6RmZiM1YwY0hWMFh6QWFDUzlEYjI1allYUmZNU0lHUTI5dVkyRjBLZ3NLQkdGNGFYTVlBYUFCQWdyTkFRb1NMME52Ym1OaGRGOHhYMjkxZEhCMWRGOHdDaEprWldNMFh6SXVZMjl1ZGk1M1pXbG5hSFFLRUdSbFl6UmZNaTVqYjI1MkxtSnBZWE1TR2k5a1pXTTBYekl2WTI5dWRpOURiMjUyWDI5MWRIQjFkRjh3R2hFdlpHVmpORjh5TDJOdmJuWXZRMjl1ZGlJRVEyOXVkaW9TQ2dsa2FXeGhkR2x2Ym5OQUFVQUJvQUVIS2d3S0JXZHliM1Z3R0FHZ0FRSXFGUW9NYTJWeWJtVnNYM05vWVhCbFFBTkFBNkFCQnlvUkNnUndZV1J6UUFGQUFVQUJRQUdnQVFjcUVBb0hjM1J5YVdSbGMwQUJRQUdnQVFjS2NRb2FMMlJsWXpSZk1pOWpiMjUyTDBOdmJuWmZiM1YwY0hWMFh6QVNIeTlrWldNMFh6SXZjbVZzZFM5TVpXRnJlVkpsYkhWZmIzVjBjSFYwWHpBYUZpOWtaV00wWHpJdmNtVnNkUzlNWldGcmVWSmxiSFVpQ1V4bFlXdDVVbVZzZFNvUENnVmhiSEJvWVJYTnpNdzlvQUVCQ3RvQkNoOHZaR1ZqTkY4eUwzSmxiSFV2VEdWaGEzbFNaV3gxWDI5MWRIQjFkRjh3Q2hKa1pXTTBYekV1WTI5dWRpNTNaV2xuYUhRS0VHUmxZelJmTVM1amIyNTJMbUpwWVhNU0dpOWtaV00wWHpFdlkyOXVkaTlEYjI1MlgyOTFkSEIxZEY4d0doRXZaR1ZqTkY4eEwyTnZibll2UTI5dWRpSUVRMjl1ZGlvU0NnbGthV3hoZEdsdmJuTkFBVUFCb0FFSEtnd0tCV2R5YjNWd0dBR2dBUUlxRlFvTWEyVnlibVZzWDNOb1lYQmxRQU5BQTZBQkJ5b1JDZ1J3WVdSelFBRkFBVUFCUUFHZ0FRY3FFQW9IYzNSeWFXUmxjMEFCUUFHZ0FRY0tjUW9hTDJSbFl6UmZNUzlqYjI1MkwwTnZiblpmYjNWMGNIVjBYekFTSHk5a1pXTTBYekV2Y21Wc2RTOU1aV0ZyZVZKbGJIVmZiM1YwY0hWMFh6QWFGaTlrWldNMFh6RXZjbVZzZFM5TVpXRnJlVkpsYkhVaUNVeGxZV3Q1VW1Wc2RTb1BDZ1ZoYkhCb1lSWE56TXc5b0FFQkNsOFNHeTkxYm5CdmIyeGZNaTlEYjI1emRHRnVkRjl2ZFhSd2RYUmZNQm9TTDNWdWNHOXZiRjh5TDBOdmJuTjBZVzUwSWdoRGIyNXpkR0Z1ZENvaUNnVjJZV3gxWlNvV0NBUVFBVW9RQUFDQVB3QUFnRDhBQUFCQUFBQUFRS0FCQkFydEFRb2ZMMlJsWXpSZk1TOXlaV3gxTDB4bFlXdDVVbVZzZFY5dmRYUndkWFJmTUFvQUNoc3ZkVzV3YjI5c1h6SXZRMjl1YzNSaGJuUmZiM1YwY0hWMFh6QVNHUzkxYm5CdmIyeGZNaTlTWlhOcGVtVmZiM1YwY0hWMFh6QWFFQzkxYm5CdmIyeGZNaTlTWlhOcGVtVWlCbEpsYzJsNlpTb3ZDaDVqYjI5eVpHbHVZWFJsWDNSeVlXNXpabTl5YldGMGFXOXVYMjF2WkdVaUNtRnplVzF0WlhSeWFXT2dBUU1xRndvTlkzVmlhV05mWTI5bFptWmZZUlVBQUVDL29BRUJLaElLQkcxdlpHVWlCMjVsWVhKbGMzU2dBUU1xR0FvTWJtVmhjbVZ6ZEY5dGIyUmxJZ1ZtYkc5dmNxQUJBd3B1Q2hrdmRXNXdiMjlzWHpJdlVtVnphWHBsWDI5MWRIQjFkRjh3Q2gwdlpXNWpNeTl5Wld4MUwweGxZV3Q1VW1Wc2RWOXZkWFJ3ZFhSZk1CSVNMME52Ym1OaGRGOHlYMjkxZEhCMWRGOHdHZ2t2UTI5dVkyRjBYeklpQmtOdmJtTmhkQ29MQ2dSaGVHbHpHQUdnQVFJS3pRRUtFaTlEYjI1allYUmZNbDl2ZFhSd2RYUmZNQW9TWkdWak0xOHlMbU52Ym5ZdWQyVnBaMmgwQ2hCa1pXTXpYekl1WTI5dWRpNWlhV0Z6RWhvdlpHVmpNMTh5TDJOdmJuWXZRMjl1ZGw5dmRYUndkWFJmTUJvUkwyUmxZek5mTWk5amIyNTJMME52Ym5ZaUJFTnZibllxRWdvSlpHbHNZWFJwYjI1elFBRkFBYUFCQnlvTUNnVm5jbTkxY0JnQm9BRUNLaFVLREd0bGNtNWxiRjl6YUdGd1pVQURRQU9nQVFjcUVRb0VjR0ZrYzBBQlFBRkFBVUFCb0FFSEtoQUtCM04wY21sa1pYTkFBVUFCb0FFSENuRUtHaTlrWldNelh6SXZZMjl1ZGk5RGIyNTJYMjkxZEhCMWRGOHdFaDh2WkdWak0xOHlMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0doWXZaR1ZqTTE4eUwzSmxiSFV2VEdWaGEzbFNaV3gxSWdsTVpXRnJlVkpsYkhVcUR3b0ZZV3h3YUdFVnpjek1QYUFCQVFyYUFRb2ZMMlJsWXpOZk1pOXlaV3gxTDB4bFlXdDVVbVZzZFY5dmRYUndkWFJmTUFvU1pHVmpNMTh4TG1OdmJuWXVkMlZwWjJoMENoQmtaV016WHpFdVkyOXVkaTVpYVdGekVob3ZaR1ZqTTE4eEwyTnZibll2UTI5dWRsOXZkWFJ3ZFhSZk1Cb1JMMlJsWXpOZk1TOWpiMjUyTDBOdmJuWWlCRU52Ym5ZcUVnb0paR2xzWVhScGIyNXpRQUZBQWFBQkJ5b01DZ1ZuY205MWNCZ0JvQUVDS2hVS0RHdGxjbTVsYkY5emFHRndaVUFEUUFPZ0FRY3FFUW9FY0dGa2MwQUJRQUZBQVVBQm9BRUhLaEFLQjNOMGNtbGtaWE5BQVVBQm9BRUhDbkVLR2k5a1pXTXpYekV2WTI5dWRpOURiMjUyWDI5MWRIQjFkRjh3RWg4dlpHVmpNMTh4TDNKbGJIVXZUR1ZoYTNsU1pXeDFYMjkxZEhCMWRGOHdHaFl2WkdWak0xOHhMM0psYkhVdlRHVmhhM2xTWld4MUlnbE1aV0ZyZVZKbGJIVXFEd29GWVd4d2FHRVZ6Y3pNUGFBQkFRcGZFaHN2ZFc1d2IyOXNYek12UTI5dWMzUmhiblJmYjNWMGNIVjBYekFhRWk5MWJuQnZiMnhmTXk5RGIyNXpkR0Z1ZENJSVEyOXVjM1JoYm5RcUlnb0ZkbUZzZFdVcUZnZ0VFQUZLRUFBQWdEOEFBSUEvQUFBQVFBQUFBRUNnQVFRSzdRRUtIeTlrWldNelh6RXZjbVZzZFM5TVpXRnJlVkpsYkhWZmIzVjBjSFYwWHpBS0FBb2JMM1Z1Y0c5dmJGOHpMME52Ym5OMFlXNTBYMjkxZEhCMWRGOHdFaGt2ZFc1d2IyOXNYek12VW1WemFYcGxYMjkxZEhCMWRGOHdHaEF2ZFc1d2IyOXNYek12VW1WemFYcGxJZ1pTWlhOcGVtVXFMd29lWTI5dmNtUnBibUYwWlY5MGNtRnVjMlp2Y20xaGRHbHZibDl0YjJSbElncGhjM2x0YldWMGNtbGpvQUVES2hjS0RXTjFZbWxqWDJOdlpXWm1YMkVWQUFCQXY2QUJBU29TQ2dSdGIyUmxJZ2R1WldGeVpYTjBvQUVES2hnS0RHNWxZWEpsYzNSZmJXOWtaU0lGWm14dmIzS2dBUU1LYmdvWkwzVnVjRzl2YkY4ekwxSmxjMmw2WlY5dmRYUndkWFJmTUFvZEwyVnVZekl2Y21Wc2RTOU1aV0ZyZVZKbGJIVmZiM1YwY0hWMFh6QVNFaTlEYjI1allYUmZNMTl2ZFhSd2RYUmZNQm9KTDBOdmJtTmhkRjh6SWdaRGIyNWpZWFFxQ3dvRVlYaHBjeGdCb0FFQ0NzMEJDaEl2UTI5dVkyRjBYek5mYjNWMGNIVjBYekFLRW1SbFl6SmZNaTVqYjI1MkxuZGxhV2RvZEFvUVpHVmpNbDh5TG1OdmJuWXVZbWxoY3hJYUwyUmxZekpmTWk5amIyNTJMME52Ym5aZmIzVjBjSFYwWHpBYUVTOWtaV015WHpJdlkyOXVkaTlEYjI1MklnUkRiMjUyS2hJS0NXUnBiR0YwYVc5dWMwQUJRQUdnQVFjcURBb0ZaM0p2ZFhBWUFhQUJBaW9WQ2d4clpYSnVaV3hmYzJoaGNHVkFBMEFEb0FFSEtoRUtCSEJoWkhOQUFVQUJRQUZBQWFBQkJ5b1FDZ2R6ZEhKcFpHVnpRQUZBQWFBQkJ3cHhDaG92WkdWak1sOHlMMk52Ym5ZdlEyOXVkbDl2ZFhSd2RYUmZNQklmTDJSbFl6SmZNaTl5Wld4MUwweGxZV3Q1VW1Wc2RWOXZkWFJ3ZFhSZk1Cb1dMMlJsWXpKZk1pOXlaV3gxTDB4bFlXdDVVbVZzZFNJSlRHVmhhM2xTWld4MUtnOEtCV0ZzY0doaEZjM016RDJnQVFFSzJnRUtIeTlrWldNeVh6SXZjbVZzZFM5TVpXRnJlVkpsYkhWZmIzVjBjSFYwWHpBS0VtUmxZekpmTVM1amIyNTJMbmRsYVdkb2RBb1FaR1ZqTWw4eExtTnZibll1WW1saGN4SWFMMlJsWXpKZk1TOWpiMjUyTDBOdmJuWmZiM1YwY0hWMFh6QWFFUzlrWldNeVh6RXZZMjl1ZGk5RGIyNTJJZ1JEYjI1MktoSUtDV1JwYkdGMGFXOXVjMEFCUUFHZ0FRY3FEQW9GWjNKdmRYQVlBYUFCQWlvVkNneHJaWEp1Wld4ZmMyaGhjR1ZBQTBBRG9BRUhLaEVLQkhCaFpITkFBVUFCUUFGQUFhQUJCeW9RQ2dkemRISnBaR1Z6UUFGQUFhQUJCd3B4Q2hvdlpHVmpNbDh4TDJOdmJuWXZRMjl1ZGw5dmRYUndkWFJmTUJJZkwyUmxZekpmTVM5eVpXeDFMMHhsWVd0NVVtVnNkVjl2ZFhSd2RYUmZNQm9XTDJSbFl6SmZNUzl5Wld4MUwweGxZV3Q1VW1Wc2RTSUpUR1ZoYTNsU1pXeDFLZzhLQldGc2NHaGhGYzNNekQyZ0FRRUtYeEliTDNWdWNHOXZiRjgwTDBOdmJuTjBZVzUwWDI5MWRIQjFkRjh3R2hJdmRXNXdiMjlzWHpRdlEyOXVjM1JoYm5RaUNFTnZibk4wWVc1MEtpSUtCWFpoYkhWbEtoWUlCQkFCU2hBQUFJQS9BQUNBUHdBQUFFQUFBQUJBb0FFRUN1MEJDaDh2WkdWak1sOHhMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0NnQUtHeTkxYm5CdmIyeGZOQzlEYjI1emRHRnVkRjl2ZFhSd2RYUmZNQklaTDNWdWNHOXZiRjgwTDFKbGMybDZaVjl2ZFhSd2RYUmZNQm9RTDNWdWNHOXZiRjgwTDFKbGMybDZaU0lHVW1WemFYcGxLaThLSG1OdmIzSmthVzVoZEdWZmRISmhibk5tYjNKdFlYUnBiMjVmYlc5a1pTSUtZWE41YlcxbGRISnBZNkFCQXlvWENnMWpkV0pwWTE5amIyVm1abDloRlFBQVFMK2dBUUVxRWdvRWJXOWtaU0lIYm1WaGNtVnpkS0FCQXlvWUNneHVaV0Z5WlhOMFgyMXZaR1VpQldac2IyOXlvQUVEQ200S0dTOTFibkJ2YjJ4Zk5DOVNaWE5wZW1WZmIzVjBjSFYwWHpBS0hTOWxibU14TDNKbGJIVXZUR1ZoYTNsU1pXeDFYMjkxZEhCMWRGOHdFaEl2UTI5dVkyRjBYelJmYjNWMGNIVjBYekFhQ1M5RGIyNWpZWFJmTkNJR1EyOXVZMkYwS2dzS0JHRjRhWE1ZQWFBQkFnck5BUW9TTDBOdmJtTmhkRjgwWDI5MWRIQjFkRjh3Q2hKa1pXTXhYekl1WTI5dWRpNTNaV2xuYUhRS0VHUmxZekZmTWk1amIyNTJMbUpwWVhNU0dpOWtaV014WHpJdlkyOXVkaTlEYjI1MlgyOTFkSEIxZEY4d0doRXZaR1ZqTVY4eUwyTnZibll2UTI5dWRpSUVRMjl1ZGlvU0NnbGthV3hoZEdsdmJuTkFBVUFCb0FFSEtnd0tCV2R5YjNWd0dBR2dBUUlxRlFvTWEyVnlibVZzWDNOb1lYQmxRQU5BQTZBQkJ5b1JDZ1J3WVdSelFBRkFBVUFCUUFHZ0FRY3FFQW9IYzNSeWFXUmxjMEFCUUFHZ0FRY0tjUW9hTDJSbFl6RmZNaTlqYjI1MkwwTnZiblpmYjNWMGNIVjBYekFTSHk5a1pXTXhYekl2Y21Wc2RTOU1aV0ZyZVZKbGJIVmZiM1YwY0hWMFh6QWFGaTlrWldNeFh6SXZjbVZzZFM5TVpXRnJlVkpsYkhVaUNVeGxZV3Q1VW1Wc2RTb1BDZ1ZoYkhCb1lSWE56TXc5b0FFQkNyY0JDaDh2WkdWak1WOHlMM0psYkhVdlRHVmhhM2xTWld4MVgyOTFkSEIxZEY4d0NnMWtaV014WHpFdWQyVnBaMmgwQ2d0a1pXTXhYekV1WW1saGN4SUdjbVZ6ZFd4MEdnd3ZaR1ZqTVY4eEwwTnZibllpQkVOdmJuWXFFZ29KWkdsc1lYUnBiMjV6UUFGQUFhQUJCeW9NQ2dWbmNtOTFjQmdCb0FFQ0toVUtER3RsY201bGJGOXphR0Z3WlVBRFFBT2dBUWNxRVFvRWNHRmtjMEFCUUFGQUFVQUJvQUVIS2hBS0IzTjBjbWxrWlhOQUFVQUJvQUVIRWdwdFlXbHVYMmR5WVhCb0t0OG9DREFJQXdnRENBTVFBVUlRWlc1ak1TNWpiMjUyTG5kbGFXZG9kRXJBS0NyWEFRZ3dFQUZDRG1WdVl6RXVZMjl1ZGk1aWFXRnpTc0FCS3FDSUJRZ3dDREFJQXdnREVBRkNFR1Z1WXpJdVkyOXVkaTUzWldsbmFIUktnSWdGS3RjQkNEQVFBVUlPWlc1ak1pNWpiMjUyTG1KcFlYTkt3QUVxb0lnRkNEQUlNQWdEQ0FNUUFVSVFaVzVqTXk1amIyNTJMbmRsYVdkb2RFcUFpQVVxMXdFSU1CQUJRZzVsYm1NekxtTnZibll1WW1saGMwckFBU3FnaUFVSU1BZ3dDQU1JQXhBQlFoQmxibU0wTG1OdmJuWXVkMlZwWjJoMFNvQ0lCU3JYQVFnd0VBRkNEbVZ1WXpRdVkyOXVkaTVpYVdGelNzQUJLcUNJQlFnd0NEQUlBd2dERUFGQ0VHVnVZelV1WTI5dWRpNTNaV2xuYUhSS2dJZ0ZLdGNCQ0RBUUFVSU9aVzVqTlM1amIyNTJMbUpwWVhOS3dBRXFvSWdGQ0RBSU1BZ0RDQU1RQVVJUVpXNWpOaTVqYjI1MkxuZGxhV2RvZEVxQWlBVXExd0VJTUJBQlFnNWxibU0yTG1OdmJuWXVZbWxoYzByQUFTcWlvQlFJWUFoZ0NBTUlBeEFCUWhKa1pXTTFYekl1WTI5dWRpNTNaV2xuYUhSS2dLQVVLcGtEQ0dBUUFVSVFaR1ZqTlY4eUxtTnZibll1WW1saGMwcUFBeXFpb0JRSVlBaGdDQU1JQXhBQlFoSmtaV00xWHpFdVkyOXVkaTUzWldsbmFIUktnS0FVS3BrRENHQVFBVUlRWkdWak5WOHhMbU52Ym5ZdVltbGhjMHFBQXlxanNCNElZQWlRQVFnRENBTVFBVUlTWkdWak5GOHlMbU52Ym5ZdWQyVnBaMmgwU29Dd0hpcVpBd2hnRUFGQ0VHUmxZelJmTWk1amIyNTJMbUpwWVhOS2dBTXFvcUFVQ0dBSVlBZ0RDQU1RQVVJU1pHVmpORjh4TG1OdmJuWXVkMlZwWjJoMFNvQ2dGQ3FaQXdoZ0VBRkNFR1JsWXpSZk1TNWpiMjUyTG1KcFlYTktnQU1xbzdBZUNHQUlrQUVJQXdnREVBRkNFbVJsWXpOZk1pNWpiMjUyTG5kbGFXZG9kRXFBc0I0cW1RTUlZQkFCUWhCa1pXTXpYekl1WTI5dWRpNWlhV0Z6U29BREtxS2dGQWhnQ0dBSUF3Z0RFQUZDRW1SbFl6TmZNUzVqYjI1MkxuZGxhV2RvZEVxQW9CUXFtUU1JWUJBQlFoQmtaV016WHpFdVkyOXVkaTVpYVdGelNvQURLcU93SGdoZ0NKQUJDQU1JQXhBQlFoSmtaV015WHpJdVkyOXVkaTUzWldsbmFIUktnTEFlS3BrRENHQVFBVUlRWkdWak1sOHlMbU52Ym5ZdVltbGhjMHFBQXlxaW9CUUlZQWhnQ0FNSUF4QUJRaEprWldNeVh6RXVZMjl1ZGk1M1pXbG5hSFJLZ0tBVUtwa0RDR0FRQVVJUVpHVmpNbDh4TG1OdmJuWXVZbWxoYzBxQUF5cWpzQjRJWUFpUUFRZ0RDQU1RQVVJU1pHVmpNVjh5TG1OdmJuWXVkMlZwWjJoMFNvQ3dIaXFaQXdoZ0VBRkNFR1JsWXpGZk1pNWpiMjUyTG1KcFlYTktnQU1xbkZFSUF3aGdDQU1JQXhBQlFnMWtaV014WHpFdWQyVnBaMmgwU29CUktoOElBeEFCUWd0a1pXTXhYekV1WW1saGMwb01XaUVLQldsdFlXZGxFaGdLRmdnQkVoSUtBZ2dCQ2dJSUF3b0RDSUFDQ2dNSWdBSmlJZ29HY21WemRXeDBFaGdLRmdnQkVoSUtBZ2dCQ2dJSUF3b0RDSUFDQ2dNSWdBSkNBaEFSIiwiYnl0ZXMiOjQwOTM3MTMsInNvdXJjZVNIQSI6IjRmMTNjZTkyOTcyMDdlNzY1N2EyMzE5MDIzZjE4ZjBjZmMxYTIzYzg1ZmViNjA3OGQ1MjVhYjc2OGUyNjliNjAiLCJncmFwaFNIQSI6IjVjNTQ2NjY0MzVhMTc1ZjNmNDkwZmZjOWVjZjZiNjIyM2RjYjA4MWFmYmI0YzkwMGVmODlhYWNiMzYwNzQyYWMifQ=='));
  const student=checkpoint('NBSN_SIDD.pth','d5e934efdff09ed0586850f7e7b8d14a7bea3703',4095109,spec.sourceSHA);
  const teacher=checkpoint('TMBSN_SIDD.pth','68e144e217feda22ba953fd7fdac9afd978804d4',10116703,
    'c222fc8b5cddc5623a9a9a7ac7cd31d1e379bc06323116ca75f8f1f69894af08');
  async function checked(bytes, sha) {
    if (!crypto.subtle) throw Error('TM-BSN 需要 HTTPS 或本机安全环境。');
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    if (Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')!==sha)
      throw Error('模型校验不通过，请检查权重版本。');
    return bytes;
  }
  async function loadWeights(model,signal,progress) {
    if (model.local) return model.local;
    const {sources,sha}=model;
    const cache = await window.caches?.open('phaselab-fusion-'+revision).catch(()=>null);
    const hit = await cache?.match(sources[0]).catch(()=>null);
    if (hit) {
      const bytes = new Uint8Array(await hit.arrayBuffer());
      if (await checked(bytes,sha).catch(()=>null)) return model.local=bytes;
    }
    for (const [index,url] of sources.entries()) {
      if(index)progress('TM-BSN · 正在切换权重来源 '+(index+1)+' / '+sources.length,.04);
      signal.throwIfAborted();
      const request = new AbortController();
      const stop = ()=>request.abort();
      signal.addEventListener('abort',stop,{once:true});
      const timer = setTimeout(stop,25000);
      try {
        const headers=url.startsWith('https://api.github.com/')?{Accept:'application/vnd.github.raw+json'}:{};
        const response = await fetch(url,{headers,signal:request.signal,credentials:'omit',referrerPolicy:'no-referrer'});
        if (!response.ok) continue;
        const bytes = new Uint8Array(await response.arrayBuffer());
        await checked(bytes,sha);
        cache?.put(sources[0],new Response(bytes)).catch(()=>{});
        return model.local=bytes;
      } catch { signal.throwIfAborted(); }
      finally { clearTimeout(timer);signal.removeEventListener('abort',stop); }
    }
    throw Error('模型下载失败。请重试，或在算法参数中导入 '+model.file+'。');
  }
  async function importWeights(file,isTeacher=false) {
    const model=isTeacher?teacher:student;
    if(file.size!==model.size)throw Error('请选择作者发布的 '+model.file+' 文件。');
    model.local=await checked(new Uint8Array(await file.arrayBuffer()),model.sha);
  }
  // Only copy pinned float ranges. Never deserialize or execute Python pickle data.
  async function assemble(weights,decode,spec) {
    const graph=decode(spec.graph),bytes=new Uint8Array(spec.bytes);
    let pos=0,src=0;
    for (const [at,offset,size] of spec.spans) {
      bytes.set(graph.subarray(src,src+at-pos),pos);
      src+=at-pos;
      bytes.set(weights.subarray(offset,offset+size),at);
      pos=at+size;
    }
    bytes.set(graph.subarray(src),pos);
    return checked(bytes,spec.graphSHA);
  }

  // Runs inside a dedicated worker. Termination also cancels an in-progress WASM inference.
  function workerMain() {
    const side=256, plane=side*side, stride=3*plane;
    function reflect(x,n){
      if(n===1)return 0;
      const i=x%(2*n-2);
      return i<n?i:2*n-2-i;
    }
    function view(x,index) {
      if (!index) return x;
      const data=new Float32Array(stride);
      for (let i=0;i<stride;i++) {
        const row=(i>>8)&255,col=i&255;
        if (index>=5) {
          const flipY=index!==6,flipX=index!==5;
          data[i]=x[i+(flipY?(255-2*row)*side:0)+(flipX?255-2*col:0)];
        } else {
          const a=(index<=2?row:col)&7,b=(index<=2?col:row)&7;
          const bump=a===3&&b>=2&&b<=5 ? (index%2?12:-12)/255 : 0;
          data[i]=Math.max(0,Math.min(1,x[i]+bump));
        }
      }
      return data;
    }
    // TMBSN.forward, SIDD benchmark defaults. Run the four rotations serially
    // to avoid keeping the entire 4-image feature pyramid in WASM memory.
    function rotated(r,c,k){
      if(k===0)return r*288+c;
      if(k===1)return c*288+287-r;
      if(k===2)return (287-r)*288+287-c;
      return (287-c)*288+r;
    }
    async function teacherTile(tile,net,head,id,total) {
      const padded=288*288,features=new Float32Array(384*plane);
      for(let k=0;k<4;k++){
        self.postMessage({id,total,pass:k});
        const values=new Float32Array(3*padded);
        for(let r=0;r<288;r++)for(let c=0;c<288;c++){
          const src=reflect(Math.abs(r-16),256)*256+reflect(Math.abs(c-16),256);
          const dst=rotated(r,c,k);
          for(let ch=0;ch<3;ch++)values[ch*padded+dst]=tile[ch*plane+src];
        }
        const image=new ort.Tensor('float32',values,[1,3,288,288]);
        const {result}=await net.run({image});
        const data=result.data;
        // Undo each rotation while gathering shift_u and shift_r (h=2).
        for(let ch=0;ch<48;ch++){
          const dst=(k*96+ch)*plane;
          for(let i=0;i<plane;i++){
            const src=ch*padded+rotated((i>>8)+16,(i&255)+16,k);
            features[dst+i]=data[src-2*288];
            features[dst+48*plane+i]=data[src+2];
          }
        }
        image.dispose();result.dispose();
      }
      const out=new Float32Array(stride),rows=16*side;
      for(let offset=0;offset<plane;offset+=rows){
        const strip=new Float32Array(384*rows);
        for(let ch=0;ch<384;ch++){
          const start=ch*plane+offset;
          strip.set(features.subarray(start,start+rows),ch*rows);
        }
        const image=new ort.Tensor('float32',strip,[1,384,16,side]);
        const {result}=await head.run({image});
        for(let ch=0;ch<3;ch++)out.set(result.data.subarray(ch*rows,(ch+1)*rows),ch*plane+offset);
        image.dispose();result.dispose();
      }
      if(!out.every(Number.isFinite))throw Error('TM-BSN 教师网络输出无效');
      return out;
    }
    self.onmessage=async ({data})=>{
      try {
        const {core,mix,wasm,mjs,threads,input,w,h,isTeacher}=data;
        ort.env.wasm.numThreads=threads;
        ort.env.wasm.proxy=false;
        ort.env.wasm.wasmBinary=wasm;
        ort.env.wasm.wasmPaths={mjs};
        const opt={executionProviders:['wasm'],graphOptimizationLevel:'all'};
        const net=await ort.InferenceSession.create(core,opt);
        const head=await ort.InferenceSession.create(mix,opt);
        const total=Math.ceil(w/side)*Math.ceil(h/side);
        let id=0;
        for(let y=0;y<h;y+=side)for(let x=0;x<w;x+=side){
          const tile=new Float32Array(stride);
          for(let i=0;i<plane;i++) {
            const p=3*(reflect(y+(i>>8),h)*w+reflect(x+(i&255),w));
            for(let c=0;c<3;c++)tile[c*plane+i]=input[p+c]/255;
          }
          if(isTeacher){
            const planes=await teacherTile(tile,net,head,id,total);
            self.postMessage({x,y,planes,id:++id,total},[planes.buffer]);
            continue;
          }
          const views=new Float32Array(stride*8);
          for(let j=0;j<8;j++){
            self.postMessage({id,total,pass:j});
            const image=new ort.Tensor('float32',view(tile,j),[1,3,side,side]);
            const {result}=await net.run({image});
            views.set(result.data,j*stride);
            image.dispose();result.dispose();
          }
          const image=new ort.Tensor('float32',tile,[1,3,side,side]);
          const features=new ort.Tensor('float32',views,[8,3,side,side]);
          const {result}=await head.run({image,views:features});
          if(result.data.length!==4*stride||!result.data.every(Number.isFinite))throw Error('融合结果无效');
          const planes=new Float32Array(5*stride);
          for(let i=0;i<stride;i++)planes[i]=Math.max(0,Math.min(1,views[i]));
          planes.set(result.data.subarray(stride),stride);
          planes.set(result.data.subarray(0,stride),4*stride);
          image.dispose();features.dispose();result.dispose();
          self.postMessage({x,y,planes,id:++id,total},[planes.buffer]);
        }
      } catch(e){self.postMessage({error:e.message||String(e)})}
    };
  }
  function runWorker(data,hooks) {
    const {signal,progress,preview}=hooks;
    const {w,h,input,isTeacher}=data;
    const passes=isTeacher?4:8;
    const outputs=Array.from({length:isTeacher?1:5},()=>({x:new Float32Array(w*h),rgb:new Uint8ClampedArray(3*w*h)}));
    const live=Float32Array.from({length:w*h},(_,i)=>.299*input[3*i]+.587*input[3*i+1]+.114*input[3*i+2]);
    const source=document.querySelector('#ort-runtime').textContent+'\n('+workerMain.toString()+')();';
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    let worker;
    try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    let abort;
    return new Promise((resolve,reject)=>{
      abort=()=>reject(signal.reason||Error('已停止'));
      signal.addEventListener('abort',abort,{once:true});
      worker.onerror=e=>reject(Error(e.message||'无法启动融合计算线程'));
      worker.onmessage=({data:t})=>{
        try {
          signal.throwIfAborted();
          if(t.error)throw Error(t.error);
          if(!t.planes){
            const label=isTeacher?'TM-BSN 教师 · 方向':'改进版 TM-BSN · 特征';
            progress(label+' '+(t.pass+1)+'/'+passes+' · 图块 '+(t.id+1)+' / '+t.total,.12+.88*(t.id+t.pass/passes)/t.total);
            return;
          }
          for(let b=0;b<outputs.length;b++){
            const {rgb,x}=outputs[b];
            for(let j=0;j<Math.min(256,h-t.y);j++)for(let i=0;i<Math.min(256,w-t.x);i++){
              const p=(t.y+j)*w+t.x+i,q=b*196608+j*256+i;
              for(let c=0;c<3;c++)rgb[p*3+c]=255*t.planes[q+c*65536];
              x[p]=.299*rgb[3*p]+.587*rgb[3*p+1]+.114*rgb[3*p+2];
              if(b===outputs.length-1)live[p]=x[p];
            }
          }
          if(t.id===t.total)resolve(outputs);
          else preview(live,null);
        }catch(e){reject(e)}
      };
      worker.postMessage(data,[input.buffer,data.core.buffer,data.mix.buffer]);
    }).finally(()=>{worker.terminate();signal.removeEventListener('abort',abort)});
  }
  // Estimate unlabelled noise from the finest diagonal Haar coefficients.
  function estimateNoise(y,w,h) {
    const bins=new Uint32Array(511);
    let count=0;
    for(let r=1;r<h;r+=2)for(let c=1;c<w;c+=2){
      const i=r*w+c;
      bins[Math.round(Math.abs(y[i]-y[i-1]-y[i-w]+y[i-w-1]))]++;
      count++;
    }
    let n=0;
    for(let i=0;i<bins.length;i++)if((n+=bins[i])>=count/2)return i/1.349;
  }

  // Work on the stitched image, across inference tile boundaries. Only the
  // observed pixels and the model prediction are available to this step.
  function protect(input,y,model,w,h,sigma) {
    const noise=Math.max(4,sigma??estimateNoise(y,w,h));
    const rgb=new Uint8ClampedArray(input.length),x=new Float64Array(w*h);
    const residual=Float32Array.from(y,(v,i)=>v-model.x[i]);
    for(let r=0;r<h;r++)for(let c=0;c<w;c++){
      const i=r*w+c;
      let sum=0,sq=0,n=0;
      for(let a=Math.max(0,r-2);a<=Math.min(h-1,r+2);a++){
        for(let j=a*w+Math.max(0,c-2);j<=a*w+Math.min(w-1,c+2);j++){
          const d=residual[j];
          sum+=d;sq+=d*d;n++;
        }
      }
      const mean=sum/n;
      const variance=Math.max(0,sq/n-mean*mean);
      const weight=Math.min(.95,Math.max(0,1-noise*noise/Math.max(variance,1)));
      // Restore coherent bias and shrink random fluctuations in flat regions.
      const shift=(1-weight)*mean;
      for(let k=3*i;k<3*i+3;k++)rgb[k]=model.rgb[k]+weight*(input[k]-model.rgb[k])+shift;
      x[i]=.299*rgb[3*i]+.587*rgb[3*i+1]+.114*rgb[3*i+2];
    }
    return {rgb,x,title:'细节保护',map:false,desc:'按每个像素周围 5 × 5 邻域估计被削弱的细节。纹理区可能保留部分噪声。'};
  }

  async function run({input,w,h},hooks,isTeacher=false) {
    const {signal,progress,asset,decode,mjs}=hooks;
    const name=isTeacher?'TM-BSN 教师':'改进版 TM-BSN';
    progress(name+' · 加载浏览器运行库和模型',.015);
    const [weights,metadata,wasm]=await Promise.all([
      loadWeights(isTeacher?teacher:student,signal,progress),
      asset(isTeacher?'teacher.json':'mix.onnx'),asset('ort-wasm-simd-threaded.wasm')
    ]);
    signal.throwIfAborted();
    progress(name+' · 校验模型',.07);
    const graphs=isTeacher?JSON.parse(new TextDecoder().decode(metadata)):null;
    const core=await assemble(weights,decode,isTeacher?graphs.trunk:spec);
    const mix=isTeacher?await assemble(weights,decode,graphs.head):
      await checked(metadata,'54c81bc972c69565b0723e2055c6411a7c1efac98ac053f81bb9665e745fd322');
    signal.throwIfAborted();
    const threads=globalThis.crossOriginIsolated?Math.min(6,Math.max(1,Math.floor((navigator.hardwareConcurrency||2)/2))):1;
    progress(name+' · 初始化 '+threads+' 线程',.10);
    const outputs=await runWorker({input:input.slice(),w,h,core,mix,wasm,mjs,threads,isTeacher},hooks);
    if(isTeacher)return [{...outputs[0],title:name,map:false,desc:'原版教师网络 · SIDD 权重 · 四方向三角掩膜 · h=2 · 反射填充 16 像素。'}];
    const titles=['原版学生','混合噪声','手机噪声','三方向','改进版 TM-BSN'];
    const notes=['TM-BSN 蒸馏学生的基础输出。','第八轮风险版，使用真实与模拟噪声训练。','第九轮风险版，使用手机实拍噪声训练。','第九轮三方向版，仅调整方向、低频亮度和色彩。','综合四个版本的彩色复原结果，各占 25%，输出为 8 位 RGB。评分按输出亮度计算。'];
    return outputs.map((o,i)=>({...o,title:titles[i],map:false,desc:notes[i]}));
  }
  return {run,protect,importWeights,download:student.sources[0],teacherDownload:teacher.sources[0]};
})();
