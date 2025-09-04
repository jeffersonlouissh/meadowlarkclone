

import handlers from "../handlers.js";
import {jest, expect, test} from "@jest/globals"

test('home page renders', () => {
    const req = {}
    const res = {render: jest.fn()}

    handlers.home(req, res)
    expect(res.render.mock.calls[0][0]).toBe('home')
})

test("about page renders",function about() {
    const res = {render: jest.fn()}
    handlers.about({}, res)
    expect(res.render.mock.calls[0][0]).toBe("about")
    expect(res.render.mock.calls[0][1])
        .toEqual(expect.objectContaining({
            fortune: expect.stringMatching(/\W/)
        }))
})

test("404 not found page renders",function notFound() {
    const res = {render: jest.fn(), status:jest.fn()}
    
    handlers.notFound({}, res)
    expect(res.render.mock.calls[0][0]).toBe("404")
    expect(res.status.mock.calls[0][0]).toBe(404)
    expect(res.render.mock.calls.length).toBe(1)
})

test("500 server error test",function serverError() {
    let res = {render: jest.fn(), status:jest.fn()}
    let next = jest.fn()
    handlers.serverError(new Error(), {}, res, next);
    expect(res.render.mock.calls[0][0]).toBe("500");
    expect(res.status.mock.calls[0][0]).toBe(500)
    expect(res.render.mock.calls.length).toBe(1)
})