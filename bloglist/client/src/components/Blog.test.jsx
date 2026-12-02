import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter as Router } from "react-router-dom";
import Blog from "./Blog";

const storeMocks = vi.hoisted(() => ({
  addLike: vi.fn(),
  user: null,
}));

vi.mock("../stores/blogs", () => ({
  useBlogsActions: () => ({
    addLike: storeMocks.addLike,
  }),
}));

vi.mock("../stores/user", () => ({
  useUser: () => storeMocks.user,
}));

const blog = {
  id: "blog-id",
  title: "Test title",
  author: "Test author",
  url: "http://www.testurl.com",
  likes: 0,
  user: {
    username: "usercreator",
    name: "Blog creator",
  },
};

describe("<Blog />", () => {
  beforeEach(() => {
    storeMocks.addLike.mockReset();
    storeMocks.user = null;
  });

  test("Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed", () => {
    render(
      <Router>
        <Blog blog={blog} />
      </Router>,
    );

    const titleElement = screen.getByText(blog.title);
    expect(titleElement).toBeDefined();

    const authorElement = screen.getByText(`by ${blog.author}`);
    expect(authorElement).toBeDefined();

    const urlElement = screen.getByText(blog.url);
    expect(urlElement).toBeDefined();

    const likesElement = screen.getByText("likes", { exact: false });
    expect(likesElement).toBeDefined();

    const likeButton = screen.queryByText("like");
    expect(likeButton).toBeNull();

    const removeButton = screen.queryByText("remove");
    expect(removeButton).toBeNull();
  });

  test("Authenticated users who are not the blog's creator are shown only the like button", () => {
    storeMocks.user = { username: "testuser" };

    render(
      <Router>
        <Blog blog={blog} />
      </Router>,
    );

    const titleElement = screen.getByText(blog.title);
    expect(titleElement).toBeDefined();

    const authorElement = screen.getByText(`by ${blog.author}`);
    expect(authorElement).toBeDefined();

    const urlElement = screen.getByText(blog.url);
    expect(urlElement).toBeDefined();

    const likesElement = screen.getByText("likes", { exact: false });
    expect(likesElement).toBeDefined();

    const likeButton = screen.getByText("like");
    expect(likeButton).toBeDefined();

    const removeButton = screen.queryByText("remove");
    expect(removeButton).toBeNull();
  });

  test("The blog's creator is also shown the delete button", () => {
    storeMocks.user = { username: "usercreator" };

    render(
      <Router>
        <Blog blog={blog} />
      </Router>,
    );

    const titleElement = screen.getByText(blog.title);
    expect(titleElement).toBeDefined();

    const authorElement = screen.getByText(`by ${blog.author}`);
    expect(authorElement).toBeDefined();

    const urlElement = screen.getByText(blog.url);
    expect(urlElement).toBeDefined();

    const likesElement = screen.getByText("likes", { exact: false });
    expect(likesElement).toBeDefined();

    const likeButton = screen.getByText("like");
    expect(likeButton).toBeDefined();

    const removeButton = screen.getByText("remove");
    expect(removeButton).toBeDefined();
  });

  test("when clicking the like button twice, event handler is called twice", async () => {
    const user = userEvent.setup();
    storeMocks.user = { username: "testuser" };

    render(
      <Router>
        <Blog blog={blog} />
      </Router>,
    );

    const button = screen.getByText("like");
    await user.click(button);
    await user.click(button);

    expect(storeMocks.addLike).toHaveBeenCalledTimes(2);
    expect(storeMocks.addLike).toHaveBeenNthCalledWith(1, blog.id);
    expect(storeMocks.addLike).toHaveBeenNthCalledWith(2, blog.id);
  });
});
