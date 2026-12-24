import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAll, newAnecdote, vote } from '../requests'
import useNotify from './useNotify'

export const useAnecdotes = () => {
    const queryClient = useQueryClient()
    const { setNotificationWithTimeout } = useNotify()

    const result = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAll,
        refetchOnWindowFocus: false,
        retry: false
    })

    const newAnecdoteMutation = useMutation({
        mutationFn: newAnecdote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
            setNotificationWithTimeout('Anecdote created successfully')
        },
        onError: () => {
            setNotificationWithTimeout(`anecdote too short, must have length 5 or more`)
        }
    })

    const voteOnAnecdoteMutation = useMutation({
        mutationFn: vote,
        onSuccess: (updatedAnecdote) => {
            queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
            setNotificationWithTimeout(`anecdote '${updatedAnecdote.content}' voted`)
        }
    })

    return {
        anecdotes: result.data,
        isPending: result.isPending,
        isError: result.isError,
        newAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes: 0}),
        vote: (anecdote) => voteOnAnecdoteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })
    }
}