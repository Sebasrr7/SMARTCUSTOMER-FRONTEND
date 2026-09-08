import {
  DeleteData,
  GetData,
  PostData,
  PutData,
} from "../../utils";

import {
  landingProducts,
  productDetails,
} from "../shpping-slice";

import {
  addToWishlist,
  removeFromWishlist,
  addToCart,
  removeFromCart,
  addNewAddress,
  placeOrder,
} from "../user-slice";

/* =========================================================
   PRODUCTS
   ========================================================= */

export const onGetProducts = () => async (dispatch) => {
  try {
    const response = await GetData("/products");

    console.log(
      "Productos recibidos:",
      response.data
    );

    dispatch(landingProducts(response.data));

    return response.data;
  } catch (err) {
    console.error(
      "Error al obtener productos:",
      err?.response?.data || err.message
    );

    return null;
  }
};

export const onGetProductDetails =
  (id) => async (dispatch) => {
    try {
      const response = await GetData(
        "/products/" + id
      );

      console.log(
        "Producto recibido:",
        response.data
      );

      dispatch(
        productDetails(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al obtener el producto:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

/* =========================================================
   WISHLIST
   ========================================================= */

export const onAddToWishlist =
  (product) => async (dispatch) => {
    try {
      if (!product?._id) {
        console.error(
          "No se puede agregar a favoritos: falta _id"
        );

        return null;
      }

      const response = await PutData(
        "/customer/wishlist",
        product
      );

      console.log(
        "Favoritos actualizados:",
        response.data
      );

      dispatch(
        addToWishlist(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al agregar a favoritos:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

export const onRemoveFromWishlist =
  (_id) => async (dispatch) => {
    try {
      const response = await DeleteData(
        "/customer/wishlist/" + _id
      );

      console.log(
        "Favoritos después de eliminar:",
        response.data
      );

      dispatch(
        removeFromWishlist(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al eliminar de favoritos:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

/* =========================================================
   CART
   ========================================================= */

export const onAddToCart =
  (product, qty) =>
  async (dispatch) => {
    try {
      if (!product?._id) {
        console.error(
          "No se puede agregar al carrito: falta _id"
        );

        return null;
      }

      const finalQty = qty !== undefined ? qty : product?.qty;
      const quantity = Number(finalQty);

      if (
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        console.error(
          "Cantidad inválida:",
          finalQty
        );

        return null;
      }

      /*
       * Customers espera:
       *
       * {
       *   _id,
       *   name,
       *   desc,
       *   type,
       *   banner,
       *   price,
       *   available,
       *   qty
       * }
       */

      const payload = {
        _id: product._id,
        name: product.name,
        desc: product.desc,
        type: product.type,
        banner: product.banner,
        price: product.price,
        available: product.available,
        qty: quantity,
      };

      console.log(
        "Enviando producto al carrito:",
        payload
      );

      const response = await PutData(
        "/customer/cart",
        payload
      );

      console.log(
        "Carrito actualizado:",
        response.data
      );

      dispatch(
        addToCart(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al agregar al carrito:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

export const onRemoveFromCart =
  (_id) => async (dispatch) => {
    try {
      const response = await DeleteData(
        "/customer/cart/" + _id
      );

      console.log(
        "Carrito después de eliminar:",
        response.data
      );

      dispatch(
        removeFromCart(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al eliminar del carrito:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

/* =========================================================
   ADDRESS
   ========================================================= */

export const onCreateAddress =
  ({
    street,
    postalCode,
    city,
    country,
  }) =>
  async (dispatch) => {
    try {
      const response = await PostData(
        "/customer/address",
        {
          street,
          postalCode,
          city,
          country,
        }
      );

      console.log(
        "Dirección creada:",
        response.data
      );

      dispatch(
        addNewAddress(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al guardar la dirección:",
        err?.response?.data || err.message
      );

      return null;
    }
  };

/* =========================================================
   ORDER
   ========================================================= */

export const onPlaceOrder =
  ({ txnId }) =>
  async (dispatch) => {
    try {
      const response = await PostData(
        "/shopping/order",
        {
          txnId,
        }
      );

      console.log(
        "Pedido creado:",
        response.data
      );

      dispatch(
        placeOrder(response.data)
      );

      return response.data;
    } catch (err) {
      console.error(
        "Error al realizar el pedido:",
        err?.response?.data || err.message
      );

      return null;
    }
  };
