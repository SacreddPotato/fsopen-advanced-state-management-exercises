import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, renderHook, screen, act } from '@testing-library/react';
import { createElement } from 'react';

vi.mock('../services/anecdotes', () => ({
    default: {
        getAll: vi.fn(),
        create: vi.fn(),
        vote: vi.fn(),
    }
}))

import anecdoteService from '../services/anecdotes';
import useAnecdotesStore, { useAnecdotes, useAnecdoteActions } from './store';
import AnecdoteList from '../components/AnecdoteList';

beforeEach(() => {
    useAnecdotesStore.setState({ anecdotes: [], notification: null, filter: '' })
    vi.clearAllMocks()
})

describe('useAnecdotesActions', () => {
    it('initialize loads anecdotes from the service', async () => {
        const mockAnecdotes = [{id: 1, content: 'Test Anecdote', votes: 0}]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

        const { result } = renderHook(() => useAnecdoteActions())

        await act(async () => { await result.current.initialize() })

        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current).toEqual(mockAnecdotes)
    })

    it('initialized anecdotes are sorted by votes', async () => {
        const mockAnecdotes = [{id: 1, content: 'Test Anecdote 1', votes: 0}, {id: 2, content: 'Test Anecdote 2', votes: 1}]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

        const { result } = renderHook(() => useAnecdoteActions())

        await act(async () => { await result.current.initialize() })

        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current[0]).toEqual(mockAnecdotes[1])
    })

    it('voting increases the amount of votes for an anecdote', async () => {
        const mockAnecdote = {id: 1, content: 'Test Anecdote 1', votes: 0}
        useAnecdotesStore.setState({ anecdotes: [mockAnecdote] })
        anecdoteService.vote.mockResolvedValue({ ...mockAnecdote, votes: 1})

        const { result } = renderHook(() => useAnecdoteActions())

        await act(async () => { await result.current.vote(1) })
        
        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current[0].votes).toBe(1)
    })
})

// Assisted by AI unfortunately
describe('AnecdoteList', () => {
    it('renders only anecdotes matching the filter', async () => {
        const anecdotes = [
            { id: 1, content: 'React makes state management easier', votes: 2 },
            { id: 2, content: 'Redux is another state manager', votes: 1 },
        ]
        useAnecdotesStore.setState({ anecdotes, filter: 'React' })
        anecdoteService.getAll.mockResolvedValue(anecdotes)

        render(createElement(AnecdoteList))

        expect(await screen.findByText('React makes state management easier')).toBeTruthy()
        expect(screen.queryByText('Redux is another state manager')).toBeNull()
    })
})