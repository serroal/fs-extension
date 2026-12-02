import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Blog from "./Blog";

const mocks = vi.hoisted(() => ({
  addLike: vi.fn(),
  deleteBlog: vi.fn(),
  user: null,
}));

vi.mock("../hooks/useBlogs", () => ({
  useBlogs: () => ({
    addLike: mocks.addLike,
    deleteBlog: mocks.deleteBlog,
  }),
}));

vi.mock("../hooks/useUser", () => ({
  default: () => ({ user: mocks.user }),
}));

const blog = {
  id: "blog-1",
  title: "Test title",
  author: "Test author",
  url: "http://www.testurl.com",
  likes: 0,
  user: {
    username: "usercreator",
  },
};

const renderBlog = () =>
  render(
    <MemoryRouter>
      <Blog blog={blog} />
    </MemoryRouter>,
  );

describe("<Blog />", () => {
  beforeEach(() => {
    mocks.addLike.mockReset();
    mocks.deleteBlog.mockReset().mockResolvedValue(undefined);
    mocks.user = null;
  });

  test("shows blog information without action buttons when unauthenticated", () => {
    renderBlog();

    expect(screen.getByText(blog.title)).toBeInTheDocument();
    expect(screen.getByText(`by ${blog.author}`)).toBeInTheDocument();
    expect(screen.getByText(blog.url)).toBeInTheDocument();
    expect(screen.getByTestId("likes")).toHaveTextContent("0");
    expect(screen.queryByRole("button", { name: "like" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "remove" })).not.toBeInTheDocument();
  });

  test("shows the like button but not remove for a different user", () => {
    mocks.user = { username: "testuser" };
    renderBlog();

    expect(screen.getByRole("button", { name: "like" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "remove" })).not.toBeInTheDocument();
  });

  test("shows remove for the blog creator", () => {
    mocks.user = { username: "usercreator" };
    renderBlog();

    expect(screen.getByRole("button", { name: "like" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "remove" })).toBeInTheDocument();
  });

  test("calls addLike when like is clicked", async () => {
    const user = userEvent.setup();
    mocks.user = { username: "testuser" };
    renderBlog();

    await user.click(screen.getByRole("button", { name: "like" }));

    expect(mocks.addLike).toHaveBeenCalledWith(blog);
  });
});
