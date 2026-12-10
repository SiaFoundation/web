package walletd

import (
	"io/fs"
	"testing"

	"go.sia.tech/web/internal/nextjs"
)

func TestRouter(t *testing.T) {
	// Main holds only a placeholder in assets. The Go module release exports the
	// UI into assets and runs this test before it tags a version.
	if _, err := fs.Stat(assets, "assets/index.html"); err != nil {
		t.Skip("no UI build in assets")
	}
	err := fs.WalkDir(assets, ".", func(path string, d fs.DirEntry, err error) error {
		if err != nil {
			t.Fatal(err)
		}
		t.Log(path)
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}

	assetFS, err := fs.Sub(assets, "assets")
	if err != nil {
		t.Fatal(err)
	}
	_, err = nextjs.NewRouter(assetFS.(fs.ReadDirFS))
	if err != nil {
		t.Fatal(err)
	}
}
