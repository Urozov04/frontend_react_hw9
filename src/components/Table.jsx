import React, { Component } from "react";
import Popup from "./ui/Popup";

export default class Table extends Component {
  initialState = {
    title: "",
    description: "",
    author: "",
    stock: "",
    genre: "",
    price: "",
  };

  constructor() {
    super();
    this.state = {
      ...this.initialState,
      data: [],
      search: "",
      editingItem: null,
      showForm: false,
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  toggleForm = (show = false) => {
    this.setState({
      showForm: show,
      ...(show ? {} : { ...this.initialState, editingItem: null }),
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { data, editingItem, ...formData } = this.state;

    const newItem = {
      ...formData,
      id: editingItem ? editingItem.id : Date.now(),
    };

    const updatedData = editingItem
      ? data.map((item) => (item.id === editingItem.id ? newItem : item))
      : [...data, newItem];

    this.setState({ data: updatedData });
    this.toggleForm(false);
  };

  handleDelete = (id) => {
    this.setState({ data: this.state.data.filter((item) => item.id !== id) });
  };

  handleUpdate = (item) => {
    this.setState({ ...item, editingItem: item });
    this.toggleForm(true);
  };

  render() {
    const {
      title,
      description,
      author,
      stock,
      price,
      genre,
      data,
      search,
      showForm,
      editingItem,
    } = this.state;

    const filtered = data.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.author.toLowerCase().includes(search.toLowerCase()) ||
        item.genre.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <input
            type="text"
            name="search"
            value={search}
            onChange={this.handleChange}
            placeholder="Search books..."
            className="w-full md:w-2/3 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          />
          <button
            onClick={() => this.toggleForm(true)}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            {editingItem ? "Edit" : "Add"}
          </button>
        </div>

        {showForm && (
          <Popup>
            <div className="bg-gradient-to-br from-white via-indigo-50 to-indigo-100 p-8 rounded-2xl shadow-xl w-full max-w-2xl mx-auto border border-indigo-100">
              <h2 className="text-3xl font-bold text-indigo-700 mb-6">
                {editingItem ? "Edit Book" : "Add Book"}
              </h2>

              <form
                onSubmit={this.handleSubmit}
                className="grid grid-cols-2 gap-6"
              >
                {["title", "description", "author", "stock", "price"].map(
                  (field) => (
                    <div key={field} className="col-span-2 md:col-span-1">
                      <label className="block mb-2 text-sm font-medium text-gray-700 capitalize">
                        {field}
                      </label>
                      <input
                        type={
                          ["stock", "price"].includes(field) ? "number" : "text"
                        }
                        name={field}
                        value={this.state[field]}
                        onChange={this.handleChange}
                        required
                        className="w-full border border-gray-300 px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
                      />
                    </div>
                  )
                )}

                <div className="col-span-2">
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Genre
                  </label>
                  <select
                    name="genre"
                    value={genre}
                    onChange={this.handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  >
                    <option value="" disabled hidden>
                      Select genre
                    </option>
                    {[
                      "Fantastika",
                      "Tarixiy",
                      "Sarguzasht",
                      "Ilmiy",
                      "Dramma",
                      "Detektiv",
                      "Romantik",
                      "Psixologik",
                      "Triller",
                      "Motivatsion",
                      "Jangari",
                      "Diniy"
                    ].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2 flex justify-between items-center mt-4">
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md transition"
                  >
                    {editingItem ? "Update" : "Create"}
                  </button>
                  <button
                    type="button"
                    onClick={() => this.toggleForm(false)}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </Popup>
        )}

        <div className="overflow-x-auto mt-6 shadow-lg rounded-lg">
          <table className="w-full table-auto border-collapse">
            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm">
              <tr>
                {[
                  "№",
                  "Title",
                  "Description",
                  "Author",
                  "Stock",
                  "Genre",
                  "Price",
                  "Delete",
                  "Update",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {filtered.length ? (
                filtered.map((item, i) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-indigo-50 transition text-sm"
                  >
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {item.title}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {item.description}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{item.author}</td>
                    <td className="px-4 py-3 text-gray-600">{item.stock}</td>
                    <td className="px-4 py-3 text-gray-600">{item.genre}</td>
                    <td className="px-4 py-3 text-gray-600">${item.price}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => this.handleDelete(item.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => this.handleUpdate(item)}
                        className="text-indigo-600 hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-6 text-center text-gray-400 italic"
                  >
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}
