/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';

const products = productsFromServer.map(product => {
  const category =
    categoriesFromServer.find(cat => cat.id === product.categoryId) || null;
  const user =
    usersFromServer.find(person => person.id === category.ownerId) || null;

  return {
    ...product,
    category,
    user,
  };
});

function normalizeSearchQuery(searchQuery) {
  return searchQuery.trim().toLowerCase();
}

function filterProductsList(
  incomeProducts,
  filterBy,
  search,
  filterByCategory,
) {
  let resArray = incomeProducts;

  if (filterBy !== 'All') {
    resArray = resArray.filter(product => product.user.name === filterBy);
  }

  if (search) {
    const searchQuery = normalizeSearchQuery(search);

    resArray = resArray.filter(product =>
      product.name.toLowerCase().includes(searchQuery),
    );
  }

  if (filterByCategory.length > 0) {
    resArray = resArray.filter(product =>
      filterByCategory.includes(product.category.title),
    );
  }

  return resArray;
}

export const App = () => {
  const [filterBy, setFilterBy] = useState('All');
  const [search, setSearch] = useState('');
  const [filterByCategory, setFilterByCategory] = useState([]);
  const visibleProducts = filterProductsList(
    products,
    filterBy,
    search,
    filterByCategory,
  );

  function handleCategorySelected(title) {
    if (filterByCategory.includes(title)) {
      setFilterByCategory(
        filterByCategory.filter(category => category !== title),
      );
    } else {
      filterByCategory.push(title);
      setFilterByCategory([...filterByCategory]);
    }
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>

            <p className="panel-tabs has-text-weight-bold">
              <a
                onClick={() => setFilterBy('All')}
                data-cy="FilterAllUsers"
                href="#/"
                className={filterBy === 'All' && 'is-active'}
              >
                All
              </a>

              {usersFromServer.map(user => (
                <a
                  onClick={() => setFilterBy(user.name)}
                  key={user.name}
                  data-cy="FilterUser"
                  href="#/"
                  className={filterBy === user.name ? 'is-active' : ''}
                >
                  {user.name}
                </a>
              ))}
            </p>

            <div className="panel-block">
              <p className="control has-icons-left has-icons-right">
                <input
                  data-cy="SearchField"
                  type="text"
                  className="input"
                  placeholder="Search"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />

                <span className="icon is-left">
                  <i className="fas fa-search" aria-hidden="true" />
                </span>

                {search !== '' && (
                  <span className="icon is-right">
                    {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
                    <button
                      onClick={() => setSearch('')}
                      data-cy="ClearButton"
                      type="button"
                      className="delete"
                    />
                  </span>
                )}
              </p>
            </div>

            <div className="panel-block is-flex-wrap-wrap">
              <a
                onClick={() => setFilterByCategory([])}
                href="#/"
                data-cy="AllCategories"
                className={`button is-success mr-6 ${filterByCategory.length !== 0 ? 'is-outlined' : ''}`}
              >
                All
              </a>

              {categoriesFromServer.map(category => (
                <a
                  onClick={() => handleCategorySelected(category.title)}
                  data-cy="Category"
                  className={`button mr-2 my-1 ${filterByCategory.includes(category.title) ? 'is-info' : ''}`}
                  href="#/"
                >
                  {category.title}
                </a>
              ))}
            </div>

            <div className="panel-block">
              <a
                data-cy="ResetAllButton"
                href="#/"
                className="button is-link is-outlined is-fullwidth"
                onClick={() => {
                  setFilterBy('All');
                  setSearch('');
                  setFilterByCategory([]);
                }}
              >
                Reset all filters
              </a>
            </div>
          </nav>
        </div>

        <div className="box table-container">
          {visibleProducts.length > 0 ? (
            <table
              data-cy="ProductTable"
              className="table is-striped is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      ID
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Product
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-down" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Category
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort-up" />
                        </span>
                      </a>
                    </span>
                  </th>

                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      User
                      <a href="#/">
                        <span className="icon">
                          <i data-cy="SortIcon" className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {visibleProducts.map(product => {
                  return (
                    <tr key={product.id} data-cy="Product">
                      <td className="has-text-weight-bold" data-cy="ProductId">
                        {product.id}
                      </td>

                      <td data-cy="ProductName">{product.name}</td>
                      <td data-cy="ProductCategory">{`${product.category.icon} - ${product.category.title}`}</td>

                      <td
                        data-cy="ProductUser"
                        className={
                          product.user.sex === 'm'
                            ? 'has-text-link'
                            : 'has-text-danger'
                        }
                      >
                        {product.user.name}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p data-cy="NoMatchingMessage">
              No products matching selected criteria
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
