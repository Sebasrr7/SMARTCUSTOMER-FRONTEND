import { DeleteData, GetData, PostData, PutData } from "../../utils";
import { landingProducts, productDetails } from "../shpping-slice";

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

    console.log("Productos recibidos:", response.data);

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

export const onGetProductDetails = (id) => async (dispatch) => {
  try {
    const response = await GetData("/products/" + id);

    console.log("Producto recibido:", response.data);

    dispatch(productDetails(response.data));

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

export const onAddToWishlist = (_id) => async (dispatch) => {
  try {
    const response = await PutData("/customer/wishlist", {
      _id,
    });

    dispatch(addToWishlist(response.data));

    return response.data;
  } catch (err) {
    console.error(
      "Error al agregar a favoritos:",
      err?.response?.data || err.message
    );

    return null;
  }
};


export const onRemoveFromWishlist = (_id) => async (dispatch) => {
  try {
    const response = await DeleteData("/customer/wishlist/" + _id);

    dispatch(removeFromWishlist(response.data));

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

export const onAddToCart = ({ _id, qty }) => async (dispatch) => {
  try {
    const response = await PutData("/customer/cart", {
      _id,
      qty,
    });

    console.log("Carrito actualizado:", response.data);

    dispatch(addToCart(response.data));

    return response.data;
  } catch (err) {
    console.error(
      "Error al agregar al carrito:",
      err?.response?.data || err.message
    );

    return null;
  }
};


export const onRemoveFromCart = (_id) => async (dispatch) => {
  try {
    const response = await DeleteData("/customer/cart/" + _id);

    dispatch(removeFromCart(response.data));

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
  ({ street, postalCode, city, country }) =>
  async (dispatch) => {
    try {
      const response = await PostData("/customer/address", {
        street,
        postalCode,
        city,
        country,
      });

      dispatch(addNewAddress(response.data));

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

export const onPlaceOrder = ({ txnId }) => async (dispatch) => {
  try {
    const response = await PostData("/shopping/order", {
      txnId,
    });

    console.log("Pedido creado:", response.data);

    dispatch(placeOrder(response.data));

    return response.data;
  } catch (err) {
    console.error(
      "Error al realizar el pedido:",
      err?.response?.data || err.message
    );

    return null;
  }
};
